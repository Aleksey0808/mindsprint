import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const StatsContext = createContext();

export const useStats = () => useContext(StatsContext);

const getTodayKey = () => {
  return new Date().toISOString().split('T')[0]; 
};

const getThisWeekKeys = () => {
  const today = new Date();
  const day = today.getDay();
  const monday = new Date(today);
  monday.setDate(today.getDate() - day + (day === 0 ? -6 : 1)); 

  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + i);
    return d.toISOString().split('T')[0];
  });
};

const formatMinutes = (minutes) => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h > 0 ? `${h}h ` : ''}${m}m`;
};

export const StatsProvider = ({ children }) => {
  const [stats, setStats] = useState({
    totalSessions: 0,
    totalMinutes: 0,
    days: {} 
  });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await AsyncStorage.getItem('stats');
      if (data) {
        setStats(JSON.parse(data));
      }
    } catch (e) {
      console.error('❌ Failed to load stats:', e);
    }
  };

  const saveStats = async (newStats) => {
    try {
      await AsyncStorage.setItem('stats', JSON.stringify(newStats));
    } catch (e) {
      console.error('❌ Failed to save stats:', e);
    }
  };

const addSession = (durationMinutes) => {
  if (durationMinutes <= 0) return;

  const today = getTodayKey();
  const updatedDays = { ...stats.days };

  if (!updatedDays[today]) {
    updatedDays[today] = { sessions: 0, minutes: 0 };
  }

  updatedDays[today].sessions += 1;
  updatedDays[today].minutes += durationMinutes;

  const updatedStats = {
    totalSessions: stats.totalSessions + 1,
    totalMinutes: stats.totalMinutes + durationMinutes,
    days: updatedDays,
  };

  setStats(updatedStats);
  saveStats(updatedStats);
};


  const getWeeklyStats = () => {
    const weekKeys = getThisWeekKeys();

    let weeklySessions = 0;
    let weeklyMinutes = 0;

    for (const key of weekKeys) {
      if (stats.days[key]) {
        weeklySessions += stats.days[key].sessions;
        weeklyMinutes += stats.days[key].minutes;
      }
    }

    return { weeklySessions, weeklyMinutes };
  };

  const getFormattedStats = () => {
    const { weeklySessions, weeklyMinutes } = getWeeklyStats();

    return {
      thisWeek: formatMinutes(weeklyMinutes),
      total: formatMinutes(stats.totalMinutes),
      sessions: stats.totalSessions,
      weeklySessions
    };
  };

  return (
    <StatsContext.Provider value={{ stats, addSession, getWeeklyStats, getFormattedStats }}>
      {children}
    </StatsContext.Provider>
  );
};

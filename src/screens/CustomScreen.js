
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import focusTips from "../data/focusTips";
import * as Progress from 'react-native-progress';
import ModalCustome from '../components/ModalCustome';
import ModalRest from '../components/ModalRest';
import { useStats } from '../context/StatsContext';

const CustomScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { addSession } = useStats();
  const { timer = 1500, rest = 300 } = route.params || {};
  const [currentTime, setCurrentTime] = useState(timer);
  const [restTime, setRestTime] = useState(rest);
  const [isRunning, setIsRunning] = useState(false);
  const [modalVisible, setModalVisible] = useState(false);
  const [restModalVisible, setRestModalVisible] = useState(false);
  const [randomTip, setRandomTip] = useState(focusTips[Math.floor(Math.random() * focusTips.length)]);
  const [phase, setPhase] = useState('focus'); 
  const [focusLeft, setFocusLeft] = useState(Math.ceil(timer / 2));
  const [resumeLeft, setResumeLeft] = useState(Math.floor(timer / 2));
  const [initialFocus, setInitialFocus] = useState(Math.ceil(timer / 2));
  const [initialResume, setInitialResume] = useState(Math.floor(timer / 2));


  const totalFocus = Math.ceil(timer / 2);
  const totalResume = Math.floor(timer / 2);

  let timeRest = restTime;

  useEffect(() => {
    let interval;
    if (isRunning) {
      if (phase === 'focus' && focusLeft > 0) {
        interval = setInterval(() => {
          setFocusLeft(prev => {
            if (prev - 1 <= 0) {
              setPhase('rest');
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else if (phase === 'rest' && restTime > 0) {
        interval = setInterval(() => {
          setRestTime(prev => {
            if (prev - 1 <= 0) {
              setIsRunning(false);
              setRestModalVisible(true);
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      } else if (phase === 'resume' && resumeLeft > 0) {
        interval = setInterval(() => {
          setResumeLeft(prev => {
            if (prev - 1 <= 0) {
              setIsRunning(false);
              const sessionDurationInSeconds = initialFocus + rest + initialResume;
              addSession(Math.round(sessionDurationInSeconds / 60));

              navigation.navigate('SessionCustom', { totalTimer: timer });
              return 0;
            }
            return prev - 1;
          });
        }, 1000);
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, phase, focusLeft, restTime, resumeLeft]);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setFocusLeft(Math.ceil(timer / 2));
    setResumeLeft(Math.floor(timer / 2));
    setRestTime(rest);
    setPhase('focus');
  };

  const getDisplayedTime = () => {
    if (phase === 'focus') return focusLeft;
    if (phase === 'rest') return restTime;
    return resumeLeft;
  };

  return (
    <ImageBackground source={require('../../assets/bg.png')} style={styles.backgroundImg}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Image source={require('../../assets/home/chicken.png')} />
          <View style={styles.wrapperText}>
            <Text style={[styles.title, { fontFamily: fonts.regular }]}>Daily Focus Quote or Tip</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>{randomTip}</Text>
          </View>
        </View>
        <Text style={[styles.ready, { fontFamily: fonts.regular }]}>Phase: {phase}</Text>
        <View style={styles.timerWrapper}>
          <Image style={styles.timerBg} source={require('../../assets/home/timer.png')} />
          <View style={styles.progressContainer}>
            <Progress.Circle
              size={250}
                progress={
              phase === 'focus'
                ? focusLeft / initialFocus
                : phase === 'rest'
                  ? restTime / rest
                  : resumeLeft / initialResume
            }
              showsText
              formatText={() => formatTime(getDisplayedTime())}
              color={phase === 'rest' ? '#FF9900' : '#00FF33'}
              borderWidth={0}
              thickness={20}
              textStyle={[styles.progressText, { fontFamily: fonts.bold }]}
            />
          </View>
        </View>
        <View style={styles.buttonContainer}>
          {isRunning ? (
            <View style={styles.buttonWrapper}>
              <TouchableOpacity style={styles.button} onPress={handleStartPause}>
                <Text style={[styles.buttonText, { fontFamily: fonts.regular }]}>Pause</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleReset}>
                <Text style={[styles.buttonText, { color: '#D62424', fontFamily: fonts.regular }]}>Cancel</Text>
              </TouchableOpacity>
            </View>
          ) : (
            <TouchableOpacity style={styles.button} onPress={() => setModalVisible(true)}>
              <Image source={require('../../assets/home/start.png')} />
            </TouchableOpacity>
          )}
        </View>
        <ModalCustome
          visible={modalVisible}
          onClose={() => {
            setModalVisible(false);
            setIsRunning(true);
          }}
          advice={randomTip}
          onConfirm={(newTimer, newRest) => {
            const half = Math.floor(newTimer / 2);
            setCurrentTime(newTimer);
            setRestTime(newRest);
            setFocusLeft(half);
            setResumeLeft(newTimer - half);
            setPhase('focus');
            setIsRunning(true);
            setModalVisible(false);
            setInitialFocus(half);      
            setInitialResume(newTimer - half); 
          }}
        />
        <ModalRest
          visible={restModalVisible}
          onClose={() => {
            setRestModalVisible(false);
            setPhase('resume');
            setIsRunning(true);
          }}
          rest={rest}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: { flex: 1, justifyContent: 'center' },
  container: { flex: 1, padding: 20, alignItems: 'center' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2248',
    borderRadius: 20,
    padding: 10,
    marginBottom: 40,
  },
  wrapperText: { gap: 10, marginLeft: 10, width: '70%' },
  title: { fontSize: 22, color: '#fff', textAlign: 'left' },
  text: { fontSize: 15, color: '#fff', textAlign: 'left' },
  ready: { fontSize: 34, color: '#fff', textAlign: 'left' },
  timerWrapper: { marginTop: 40, alignItems: 'center', justifyContent: 'center' },
  timerBg: { position: 'absolute' },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    marginTop: 60,
  },
  buttonWrapper: { flexDirection: 'column', alignItems: 'center', gap: 60 },
  button: {},
  buttonText: { color: '#fff', fontSize: 34 },
  progressText: { color: '#fff', fontSize: 40 },
});

export default CustomScreen;

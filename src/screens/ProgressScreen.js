import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  TouchableOpacity
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useStats } from '../context/StatsContext';

const ProgressScreen = ({ navigation }) => {
  const fonts = useFont();
  const { getFormattedStats } = useStats();
  const { thisWeek, total, sessions } = getFormattedStats();
  console.log('thisWeek', thisWeek)
  console.log('total', total)
  console.log('sessions', sessions)

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.backgroundImg}
    >
       <Text style={[styles.title, { fontFamily: fonts.bold }]}>Your Progress</Text>
      <SafeAreaView style={styles.container}>
       

        <View style={styles.statsBlock}>
          <View style={styles.statsContainer}>
            <View style={styles.statsWrapper}>
              <Text style={[styles.label, { fontFamily: fonts.regular }]}>This Week</Text>
              <Text style={[styles.value, { fontFamily: fonts.bold }]}>{thisWeek}</Text>
            </View>
            <View style={styles.statsWrapper}>
              <Text style={[styles.label, { fontFamily: fonts.regular }]}>Total</Text>
              <Text style={[styles.value, { fontFamily: fonts.bold }]}>{total}</Text>
            </View>
          </View>
          <Text style={[styles.label, { fontFamily: fonts.regular }]}>Focused Sessions</Text>
          <Text style={[styles.value, { fontFamily: fonts.bold }]}>{sessions}</Text>
        </View>

      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    alignItems: 'center',
  },
  container: {
    // flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start',
    backgroundColor: '#0A0F28',
    marginTop: 20,
    height: '80%',
    width: '90%',
    borderRadius: 20,
  },
  title: {
    marginTop: 80,
    fontSize: 28,
    color: '#fff',
    fontWeight: 900,
  },
  statsBlock: {
    padding: 20,
    width: '100%',
    alignItems: 'center',
    gap: 16,
  },
  statsContainer: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: -20,
  },
  statsWrapper: {
    alignItems: 'center',
  },
  label: {
    fontSize: 18,
    color: '#955725',
    fontWeight: 900,
  },
  value: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 900,
  },
});

export default ProgressScreen;

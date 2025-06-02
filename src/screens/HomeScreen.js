import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
  Image,
  ImageBackground
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFont } from '../context/FontContext';
import focusTips from "../data/focusTips";
import * as Progress from 'react-native-progress';
import ModalTimer from '../components/ModalTimer';
import { useStats } from '../context/StatsContext';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation, route }) => {
  const fonts = useFont();
  const { addSession } = useStats();
  const [currentTime, setCurrentTime] = useState(1800);
  const [totalTime, setTotalTime] = useState(1800);
  const [isRunning, setIsRunning] = useState(false); 
  const [modalVisible, setModalVisible] = useState(false); 
  const [randomTip, setRandomTip] = useState(focusTips[Math.floor(Math.random() * focusTips.length)]);

  const progress = currentTime / totalTime;

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

useEffect(() => {
  if (route.params?.start) {
    setCurrentTime(totalTime);
    setIsRunning(true);
    navigation.setParams({ start: undefined });
  }
}, [route.params, navigation, totalTime]);

 useEffect(() => {
  let interval;
  if (isRunning && currentTime > 0) {
    interval = setInterval(() => {
      setCurrentTime((prev) => prev - 1);
    }, 1000);
  } else if (currentTime === 0 && isRunning) {
    setModalVisible(true)
    setIsRunning(false);
    setCurrentTime(totalTime); 
    const rawMinutes = Math.round(totalTime / 60);
    const durationMinutes = rawMinutes > 0 ? rawMinutes : 1;
    addSession(durationMinutes);

  }
  return () => clearInterval(interval);
}, [isRunning, currentTime, totalTime]);

  // Обработчики кнопок
const handleStartPause = () => {
  if (currentTime === 0) {
    setCurrentTime(totalTime); 
  }
  setIsRunning(!isRunning);
};

  const handleReset = () => {
    setIsRunning(false);
    setCurrentTime(totalTime);
  };

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.backgroundImg}
    >
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Image source={require('../../assets/home/chicken.png')} />
          <View style={styles.wrapperText}>
            <Text style={[styles.title, { fontFamily: fonts.regular }]}>Daily Focus Quote or Tip</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>
              {randomTip}
            </Text>
          </View>
        </View>
        <Text style={[styles.ready, { fontFamily: fonts.regular }]}>Hi ! Ready to focus?</Text>
        <View style={styles.timerWrapper}>
          <Image style={styles.timerBg} source={require('../../assets/home/timer.png')} />
          <View style={styles.progressContainer}>
            <Progress.Circle
              size={250}
              progress={progress}
              showsText
              formatText={() => formatTime(currentTime)}
              color={'#00FF33'}
              borderWidth={0}
              thickness={20}
              textStyle={[styles.progressText, { fontFamily: fonts.bold }]}
            />
          </View>
        </View>
        <View style={styles.buttonContainer}>
          {isRunning ? 
            <View style={styles.buttonWrapper}>
              <TouchableOpacity style={styles.button} onPress={handleStartPause}>
                <Text style={[styles.buttonText, { fontFamily: fonts.regular }]}>Pause</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.button} onPress={handleReset}>
                <Text style={[styles.buttonText, { color: '#D62424', fontFamily: fonts.regular }]}>Cancel</Text> 
              </TouchableOpacity>
            </View>
          : 
            <TouchableOpacity style={styles.button} onPress={handleStartPause}>
              <Image source={require('../../assets/home/start.png')} />
            </TouchableOpacity>
          }
         
        </View>
        <ModalTimer 
        visible={modalVisible} 
        onClose={() => setModalVisible(false)} 
        advice={randomTip}
        />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'center',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1C2248',
    borderRadius: 20,
    padding: 10,
    marginBottom: 40,
  },
  wrapperText: {
    gap: 10,
    marginLeft: 10,
    width: '70%',
  },
  title: {
    fontSize: 22,
    color: '#fff',
    textAlign: 'left',
  },
  text: {
    fontSize: 15,
    color: '#fff',
    textAlign: 'left',
  },
  ready: {
    fontSize: 34,
    color: '#fff',
    textAlign: 'left',
  },
  timerWrapper: {
    marginTop: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerBg: {
    position: 'absolute'
  },
  buttonContainer: {
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 20,
  marginTop: 60,
},
buttonWrapper: {
  flexDirection: 'column',
  alignItems: 'center',
  gap: 60,
},
button: {

},
buttonText: {
  color: '#fff',
  fontSize: 34,
},
progressText: {
  color: '#fff',
  fontSize: 40,
},
});

export default HomeScreen;
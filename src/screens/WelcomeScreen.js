import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const fonts = useFont();

  return (
      <ImageBackground
          source={require('../../assets/welcome/welcome.png')}
          style={styles.backgroundImg}
        >
      <SafeAreaView style={styles.container}>
          <Text style={[styles.text, {  marginHorizontal: 60, fontFamily: fonts.regular }]}>
            Welcome to Concentration!
          </Text>
          <Image source={require('../../assets/welcome/watch.png')} />
          <Text style={[styles.text, { fontFamily: fonts.regular }]}>
            Set custom timers, stay distraction-free, and train your brain. Track your progress, build healthy habits. 
            Let’s boost your attention — one session at a time!
          </Text>
      
      </SafeAreaView>
          <TouchableOpacity style={styles.nextButton} onPress={() => {
            navigation.navigate('Home')}
          }
            >
            <Image source={require('../../assets/welcome/start.png')} />
          </TouchableOpacity>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    alignItems: 'center',
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    color: '#fff',
    textAlign: 'center',
    marginHorizontal: 40,
    marginVertical: 60,
  },
  nextButton: {
    marginTop: 'auto',
    marginBottom: 80,
  },
});

export default WelcomeScreen;
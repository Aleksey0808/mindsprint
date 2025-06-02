
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  TouchableOpacity
} from 'react-native';
import * as Updates from "expo-updates";
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const SessionScreen = ({ navigation }) => {
  const fonts = useFont();
  
  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.backgroundImg}
    >
    <SafeAreaView style={styles.container}>
      <Image source={require('../../assets/session/imageTop.png')} style={styles.imageTop} />
      <Image source={require('../../assets/session/image.png')} style={styles.image} />
      <Text style={[styles.text, { fontFamily: fonts.regular }]}>Session Complete!</Text>
      <View style={styles.buttonWrapper}>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home')}>
        <Image source={require('../../assets/modal/home.png')} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Home', { screen: 'HomeTab', params: { start: true } })}>
        <Image source={require('../../assets/session/start.png')} />
      </TouchableOpacity>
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
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  text: {
    color: '#fff',
    fontSize: 32,
    textAlign: 'center',
    position: 'absolute',
    top: 300,
  },
  buttonWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 40,
    marginBottom: 80,
  },
  button: {
    // marginTop: 'auto',
    // marginBottom: 60,
  },
  imageTop: {
    position: 'absolute',
    top: 0,
    width: '100%',
  },
  image: {
    position: 'absolute',
    bottom: 300,
  },
});

export default SessionScreen;

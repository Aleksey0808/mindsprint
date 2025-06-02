import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  TouchableOpacity,
  Linking
} from 'react-native';
import { useFont } from '../context/FontContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = ({ navigation }) => {
  const fonts = useFont();

  const handlePolicy = () => {
  Linking.openURL('https://adfocus.digital/mindsprint-policy');
};

const handleTerms = () => {
  Linking.openURL('https://adfocus.digital/mindsprint-terms');
};

  return (
    <ImageBackground
      source={require('../../assets/bg.png')}
      style={styles.backgroundImg}
    >
       <Text style={[styles.title, { fontFamily: fonts.bold }]}>Settings</Text>
      <SafeAreaView style={styles.container}>
        <View style={styles.wrapperPolicy}>
          <TouchableOpacity style={styles.link} onPress={handlePolicy}>
            <Text style={[styles.textLink, { fontFamily: fonts.regular }]}>Privacy Policy</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.link} onPress={handleTerms}>
            <Text style={[styles.textLink, { fontFamily: fonts.regular }]}>Terms Of Use</Text>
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
  },
    wrapperPolicy: {
    marginTop: 20,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'flex-start', 
    gap: 40,
  },
  link: {
    backgroundColor: '#eeaa06',
    paddingVertical: 20,
    paddingHorizontal: 60,
    borderRadius: 20
  },
  textLink: {
    fontSize: 32,
    color: '#fff',
  }
});

export default SettingsScreen;

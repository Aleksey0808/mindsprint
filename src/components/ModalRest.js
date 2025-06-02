import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const ModalRest = ({ visible, onClose, rest }) => {
  const fonts = useFont();
  const navigation = useNavigation();

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
          {/* <View style={styles.modalView}> */}
            <TouchableOpacity style={styles.close} onPress={() => onClose()  }>
              <Image source={require('../../assets/modal/close.png')} />
            </TouchableOpacity>
            <Text style={[styles.title, { fontFamily: fonts.regular }]}>Nice work!</Text>
            <Text style={[styles.text, { fontFamily: fonts.regular }]}>Rest {formatTime(rest)}</Text>
             <TouchableOpacity style={styles.button} onPress={() => onClose()  }>
              <Image source={require('../../assets/modal/start.png')} />
            </TouchableOpacity>
           <Image style={styles.chicken} source={require('../../assets/modal/chicken.png')} />
          {/* </View> */}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
  },
  modalView: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1D3A35',
    borderRadius: 20,
    borderColor: '#18322E',
    borderWidth: 8,
    padding: 20,
    margin: 40,
  },
  close: {
    position: 'absolute',
    top: 60,
    right: 20
  },
  chicken: {
    position: 'absolute',
    bottom: 0
  },
  title: {
    color: '#fff',
    fontSize: 32,
    textAlign: 'center',
  },
  text: {
    color: '#fff',
    fontSize: 23,
    textAlign: 'center',
    marginBottom: 100,
  },
  button: {
    marginBottom: 200,
  }
});

export default ModalRest;
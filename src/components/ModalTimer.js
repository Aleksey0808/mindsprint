import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const ModalTimer = ({ visible, onClose, advice }) => {
  const fonts = useFont();
  const navigation = useNavigation();

  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <Text style={[styles.title, { fontFamily: fonts.regular }]}>Don’t lose your progress!</Text>
            <View style={styles.board}>
              <Image source={require('../../assets/modal/advice.png')} />
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>{advice}</Text>
            </View>
            <View style={styles.buttonRow}>
              <TouchableOpacity onPress={() => { 
                onClose(); 
                navigation.navigate('Home');
                }}>
                <Image source={require('../../assets/modal/home.png')} style={styles.buttonImage} />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  onClose();
                  navigation.navigate('Session');
                }
                }
              >
                <Image source={require('../../assets/modal/next.png')} style={styles.buttonImage} />
              </TouchableOpacity>
            </View>
          </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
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
  buttonRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 32,
    textAlign: 'center',
    marginBottom: 20,
  },
  text: {
    color: '#1D3A35',
    fontSize: 20,
    textAlign: 'left',
  },
  board: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e6eccf',
    borderRadius: 20,
    padding: 20,
    margin: 20,
  },
});

export default ModalTimer;
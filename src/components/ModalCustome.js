import React, { useState } from 'react';
import { View, TouchableOpacity, Image, Modal, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useFont } from '../context/FontContext';

const ModalCustome = ({ visible, onClose, advice, onConfirm }) => {
  const fonts = useFont();
  const navigation = useNavigation();
  const [timer, setTimer] = useState(1500);
  const [rest, setRest] = useState(300);
  const [type, setType] = useState(false);

const formatTime = (time) => {
  const safeTime = Math.max(time, 0);
  const minutes = Math.floor(safeTime / 60);
  const seconds = safeTime % 60;
  return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
};


  return (
    <Modal animationType="fade" transparent={true} visible={visible} onRequestClose={onClose}>
      <View style={styles.centeredView}>
          <View style={styles.modalView}>
            {type ?
              <Text style={[styles.title, { fontFamily: fonts.regular }]}>Rest</Text>
            :
              <Text style={[styles.title, { fontFamily: fonts.regular }]}>Custom</Text>
            }
            <View style={styles.board}>
              <Image source={require('../../assets/modal/advice.png')} />
              <Text style={[styles.text, { fontFamily: fonts.regular }]}>{advice}</Text>
            </View>
              <Text style={[styles.text, { color: '#fff', fontSize: 22, fontFamily: fonts.regular }]}>
                {type ? 'Rest duration' : 'Focus duration'}
              </Text>
            <View style={styles.timerRow}>
              <TouchableOpacity onPress={() => { 
                if (type) {
                setRest((prev) => Math.max(prev - 10, 0));
              } else {
                setTimer((prev) => Math.max(prev - 10, 0));
              }
                }}>
                <Image source={require('../../assets/modal/minus.png')} style={styles.buttonImage} />
              </TouchableOpacity>
              <View style={styles.timerWrapper}>
                <Text style={[styles.timer, { fontFamily: fonts.regular }]}>
                  {formatTime(type ? rest : timer)}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => {
                 if (type) {
                  setRest((prev) => prev + 10);
                } else {
                  setTimer((prev) => prev + 10);
                }
                }
                }
              >
                <Image source={require('../../assets/modal/plus.png')} style={styles.buttonImage} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
                style={styles.button}
                onPress={() => {
                  if (!type) {
                    setType(true); 
                  } else {
                    onConfirm(timer, rest);
                    onClose(); 
                    setType(false)
                  }
                }}
              >
              <Image source={require('../../assets/modal/start.png')} />
            </TouchableOpacity>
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
    backgroundColor: '#224E48',
    borderRadius: 20,
    borderColor: '#18322E',
    borderWidth: 8,
    padding: 20,
    margin: 40,
  },
  timerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 10,
    marginTop: 10,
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
  timerWrapper: {
    backgroundColor: '#e6eccf',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 20,
  },
  timer: {
    color: '#1D3A35',
    fontSize: 32,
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
  button: {
    marginTop: 40,
  },
});

export default ModalCustome;
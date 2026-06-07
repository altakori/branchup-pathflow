import React from 'react';
import { Modal, View, Text, Button, StyleSheet } from 'react-native';

interface ModalScreenProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  content: string;
}

const ModalScreen: React.FC<ModalScreenProps> = ({ visible, onClose, title, content }) => {
  return (
    <Modal visible={visible} animationType="slide">
      <View style={styles.container}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.content}>{content}</Text>
        <Button title="Close" onPress={onClose} />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  content: {
    fontSize: 16,
    marginBottom: 20,
  },
});

export default ModalScreen;
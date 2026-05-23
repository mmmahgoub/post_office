import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import { samplePOBoxTemplate } from '../data/sampleData';

export default function LoginScreen({ onLogin, onAddPOBox }) {
  const [poBox, setPoBox] = useState('');
  const [phone, setPhone] = useState('');

  const tryLogin = () => {
    const ok = onLogin(poBox.trim(), phone.trim());
    if (!ok) {
      Alert.alert('Login failed', 'PO Box number or phone is incorrect for demo data.');
    }
  };

  const addDemoBox = () => {
    const newBox = { ...samplePOBoxTemplate, number: poBox || `BOX${Math.floor(Math.random()*900)+100}`, phone: phone || '00000000' };
    onAddPOBox(newBox);
    Alert.alert('Added', `Demo PO Box ${newBox.number} added. You can now login with it using phone ${newBox.phone}.`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Post Office Demo — Login</Text>
      <TextInput
        placeholder="P.O. Box number"
        value={poBox}
        onChangeText={setPoBox}
        style={styles.input}
        keyboardType="default"
      />
      <TextInput
        placeholder="Phone (password)"
        value={phone}
        onChangeText={setPhone}
        style={styles.input}
        keyboardType="phone-pad"
      />
      <View style={styles.buttons}>
        <Button title="Login" onPress={tryLogin} />
        <Button title="Add PO Box (demo)" onPress={addDemoBox} />
      </View>
      <Text style={styles.hint}>Use a demo PO Box or add your own for testing.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, flex: 1, justifyContent: 'center' },
  title: { fontSize: 20, fontWeight: '600', marginBottom: 12, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 10, borderRadius: 6 },
  buttons: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  hint: { marginTop: 16, color: '#666', textAlign: 'center' }
});

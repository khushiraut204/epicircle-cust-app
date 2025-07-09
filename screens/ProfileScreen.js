import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  useEffect(() => {
    const loadProfile = async () => {
      const sessionPhone = await AsyncStorage.getItem('session');
      const storedName = await AsyncStorage.getItem('name');
      if (sessionPhone) setPhone(sessionPhone);
      if (storedName) setName(storedName);
    };
    loadProfile();
  }, []);

  const saveName = async () => {
    await AsyncStorage.setItem('name', name);
    Alert.alert('Saved', 'Profile updated successfully!');
  };

  const logout = async () => {
    await AsyncStorage.clear();
    navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
  };

  return (
    <View style={{ padding: 20 }}>
      <Text style={{ fontSize: 22, fontWeight: 'bold' }}>My Profile</Text>
      <Text style={{ marginTop: 20 }}>Phone Number:</Text>
      <Text style={{ marginBottom: 10 }}>{phone}</Text>

      <Text style={{ marginTop: 10 }}>Name:</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        placeholder="Enter your name"
        style={{ borderWidth: 1, padding: 10, marginBottom: 20 }}
      />

      <Button title="Save Name" onPress={saveName} />
      <View style={{ marginVertical: 10 }} />
      <Button title="Logout" color="red" onPress={logout} />
    </View>
  );
}

import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OTPScreen({ route, navigation }) {
  const { phone } = route.params;
  const [otp, setOtp] = useState('');

  const verifyOTP = async () => {
    if (otp === '123456') {
      await AsyncStorage.setItem('session', phone);
      navigation.replace('HomeScreen', { phone });
    } else {
      Alert.alert('Invalid OTP');
    }
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Enter 6-digit OTP sent to {phone}</Text>
      <TextInput
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
        style={{ borderWidth: 1, marginVertical: 20, padding: 10 }}
      />
      <Button title="Verify OTP" onPress={verifyOTP} />
    </View>
  );
}
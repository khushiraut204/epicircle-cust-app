import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';

export default function LoginScreen({ navigation }) {
  const [phone, setPhone] = useState('');

  return (
    <View style={{ padding: 20 }}>
      <Text>Login with Phone</Text>
      <TextInput
        placeholder="Enter Phone Number"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        style={{ borderWidth: 1, marginVertical: 20, padding: 10 }}
      />
      <Button title="Continue" onPress={() => navigation.navigate('OTP', { phone })} />
    </View>
  );
}

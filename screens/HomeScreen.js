import React, { useEffect, useState } from 'react';
import { View, Text, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ navigation, route }) {
  const [phone, setPhone] = useState(route.params?.phone || '');

  useEffect(() => {
    const getPhone = async () => {
      const sessionPhone = await AsyncStorage.getItem('session');
      if (sessionPhone) setPhone(sessionPhone);
    };
    getPhone();
  }, []);

  return (
    <View style={{ padding: 20 }}>
      <Text>Welcome, {phone}</Text>
      <Button title="Schedule Pickup" onPress={() => navigation.navigate('SchedulePickup')} />
      <Button title="Profile" onPress={() => navigation.navigate('Profile')} />

      <Button title="Order History" onPress={() => navigation.navigate('OrderHistory')} />
    </View>
  );
}
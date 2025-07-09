import React, { useState } from 'react';
import { View, Text, TextInput, Button } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SchedulePickup({ navigation }) {
  const [date, setDate] = useState(new Date());
  const [slot, setSlot] = useState('');
  const [address, setAddress] = useState('');
  const [mapLink, setMapLink] = useState('');

  const submitPickup = async () => {
    const newRequest = {
      id: Date.now(),
      date: date.toDateString(),
      slot,
      address,
      mapLink,
      status: 'Pending',
    };

    const existing = JSON.parse(await AsyncStorage.getItem('orders')) || [];
    existing.push(newRequest);
    await AsyncStorage.setItem('orders', JSON.stringify(existing));

    navigation.goBack();
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>Schedule Pickup</Text>
      <DateTimePicker value={date} mode="date" display="default" onChange={(e, d) => setDate(d || date)} />
      <TextInput placeholder="Time Slot (e.g., 10-11 AM)" value={slot} onChangeText={setSlot} style={{ borderWidth: 1, marginVertical: 10 }} />
      <TextInput placeholder="Address" value={address} onChangeText={setAddress} style={{ borderWidth: 1, marginVertical: 10 }} />
      <TextInput placeholder="Google Map Link (optional)" value={mapLink} onChangeText={setMapLink} style={{ borderWidth: 1, marginVertical: 10 }} />
      <Button title="Submit" onPress={submitPickup} />
    </View>
  );
}
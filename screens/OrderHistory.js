import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function OrderHistory() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const loadOrders = async () => {
      const data = JSON.parse(await AsyncStorage.getItem('orders')) || [];
      setOrders(data);
    };
    loadOrders();
  }, []);

  const approveOrder = (id) => {
    const updated = orders.map(o => o.id === id ? { ...o, status: 'Accepted', pickupCode: 1234, } : o);
    setOrders(updated);
    AsyncStorage.setItem('orders', JSON.stringify(updated));
  };

  return (
    <FlatList
      data={orders}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={{ padding: 10, borderBottomWidth: 1 }}>
          <Text>Date: {item.date}</Text>
          <Text>Time Slot: {item.slot}</Text>
          <Text>Address: {item.address}</Text>
          <Text>Status: {item.status}</Text>
          {item.status === 'Pending for Approval' && (
            <Button title="Approve" onPress={() => approveOrder(item.id)} />
          )}
          {item.pickupCode && <Text>Pickup Code: {item.pickupCode}</Text>}
        </View>
      )}
    />
  );
}

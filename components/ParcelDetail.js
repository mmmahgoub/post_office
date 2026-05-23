import React from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';

export default function ParcelDetail({ parcel, onBack }) {
  const trace = parcel.trace || [];

  return (
    <View style={styles.container}>
      <Button title="Back" onPress={onBack} />
      <Text style={styles.title}>Tracking: {parcel.tracking}</Text>
      <Text>Summary: {parcel.summary}</Text>
      <Text>Destination: {parcel.destination}</Text>
      <Text style={styles.section}>Trace</Text>
      <FlatList
        data={trace}
        keyExtractor={t => t.time}
        renderItem={({ item }) => (
          <View style={styles.traceItem}>
            <Text style={styles.traceTime}>{item.time}</Text>
            <Text style={styles.traceLocation}>{item.location} — {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, flex: 1 },
  title: { fontSize: 16, fontWeight: '700', marginTop: 8 },
  section: { marginTop: 12, fontWeight: '600' },
  traceItem: { paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: '#eee' },
  traceTime: { color: '#666', fontSize: 12 },
  traceLocation: { marginTop: 4 }
});

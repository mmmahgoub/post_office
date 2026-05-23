import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';

export default function Dashboard({ user, onOpenParcel, onLogout, poBoxes }) {
  const parcels = user.parcels || [];
  const incoming = (user.incoming || []);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>P.O. Box {user.number}</Text>
        <Button title="Logout" onPress={onLogout} />
      </View>

      <Text style={styles.section}>Delivered to your box</Text>
      <FlatList
        data={parcels}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => onOpenParcel(item)}>
            <Text style={styles.itemTitle}>{item.tracking}</Text>
            <Text style={styles.itemSmall}>{item.summary}</Text>
          </TouchableOpacity>
        )}
      />

      <Text style={styles.section}>Incoming / In transit</Text>
      <FlatList
        data={incoming}
        keyExtractor={i => i.id}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => onOpenParcel(item)}>
            <Text style={styles.itemTitle}>{item.tracking}</Text>
            <Text style={styles.itemSmall}>Current: {item.currentLocation}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, flex: 1 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 18, fontWeight: '600' },
  section: { marginTop: 12, fontWeight: '600' },
  item: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#eee' },
  itemTitle: { fontWeight: '600' },
  itemSmall: { color: '#555', marginTop: 4 }
});

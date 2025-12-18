import React, { useMemo, useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import AppBar from '../components/AppBar';

export default function TodoListScreen() {
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Acheter du lait', done: false },
    { id: '2', title: 'Réviser React Navigation', done: true },
    { id: '3', title: 'Faire le TP', done: false },
  ]);

  const data = useMemo(() => tasks, [tasks]);

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <View style={styles.container}>
      <AppBar title="Mes tâches" />
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.item} onPress={() => toggleTask(item.id)}>
            <View style={[styles.dot, item.done && styles.dotDone]} />
            <Text style={[styles.itemText, item.done && styles.itemTextDone]}>{item.title}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  listContent: {
    padding: 16,
    gap: 12,
  },
  item: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#FF3B30',
  },
  dotDone: {
    backgroundColor: '#34C759',
  },
  itemText: {
    flex: 1,
    fontSize: 16,
    color: '#1C1C1E',
    fontWeight: '500',
  },
  itemTextDone: {
    color: '#8E8E93',
    textDecorationLine: 'line-through',
  },
});

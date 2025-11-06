import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function ProfileOverlay() {
  const [items, setItems] = useState([
    { id: 1, icon: 'account', text: 'Keybird Evasco' },
    { id: 2, icon: 'facebook', text: 'Keyb Keyb' },
    { id: 3, icon: 'email', text: 'keybirdevasco@gmail.com' },
  ]);

  const addItem = (icon, text) => {
    const newItem = {
      id: Math.max(...items.map(item => item.id), 0) + 1,
      icon,
      text,
    };
    setItems([...items, newItem]);
  };

  return (
    <View style={styles.container}>
      {/* Card Container */}
      <View style={styles.card}>
        
        {/* Render Items */}
        {items.map(item => (
          <TouchableOpacity key={item.id} style={styles.button}>
            <MaterialCommunityIcons name={item.icon} size={20} color="#fff" />
            <Text style={styles.buttonText}>{item.text}</Text>
          </TouchableOpacity>
        ))}

        {/* Empty Space */}
        <View style={styles.emptySpace} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    paddingHorizontal: 20,
  },
  card: {
    width: '100%',
    maxWidth: 300,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
    paddingBottom: 100,
  },
  button: {
    width: '100%',
    backgroundColor: '#0d9488',
    borderRadius: 16,
    paddingVertical: 16,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 16,
  },

  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  emptySpace: {
    flex: 1,
  },
});
import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const IconButton = ({ title, iconName, color }) => (
  <TouchableOpacity style={[styles.button, { backgroundColor: color }]}>
    <Text style={styles.text}>{title}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: { flex: 1, padding: 12, borderRadius: 5, marginHorizontal: 5, alignItems: 'center' },
  text: { color: '#fff', fontWeight: 'bold' }
});

export default IconButton;
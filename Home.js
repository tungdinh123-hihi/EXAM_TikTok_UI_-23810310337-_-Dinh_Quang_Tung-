import React from 'react';
import { View, Text, FlatList, TextInput, Image, StyleSheet } from 'react-native';

const HomeScreen = () => {
  const categories = [{id: '1', name: 'Pizza'}, {id: '2', name: 'Burgers'}, {id: '3', name: 'Steak'}]; 

  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Explorer</Text> [cite: 61]
      
      {/* Nhóm 1: Search Bar */}
      <View style={styles.searchSection}>
        <TextInput placeholder="Search for meals or area" style={styles.searchInput} /> [cite: 69]
        <Text>Filter</Text> [cite: 71]
      </View>

      {/* Nhóm 2: Top Categories */}
      <Text style={styles.sectionTitle}>Top Categories</Text> [cite: 70]
      <FlatList 
        horizontal
        data={categories}
        renderItem={({item}) => <View style={styles.catItem}><Text>{item.name}</Text></View>}
      />

      {/* Nhóm 3: Popular Items */}
      <Text style={styles.sectionTitle}>Popular Items</Text> [cite: 75]
      <View style={styles.foodCard}>
        <Text>Food 1 - By Viet Nam</Text> [cite: 77, 78]
        <Text>1$</Text> [cite: 83]
      </View>
      
      {/* Nhóm 4: Sale-off Items */}
      <Text style={styles.sectionTitle}>Popular Items (Sale)</Text> [cite: 81]
      <View style={styles.foodCard}>
        <Text style={styles.saleBadge}>10% OFF</Text> [cite: 84]
      </View>
    </View>
  );
};
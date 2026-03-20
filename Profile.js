import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

const ProfileScreen = () => {
  return (
    <View style={styles.container}>
      {/* Phần 1: Header chứa avatar */}
      <View style={styles.blueHeader}> [cite: 95]
        <View style={styles.avatarPlaceholder} /> [cite: 96]
      </View>

      {/* Phần 2: Thông tin */}
      <View style={styles.infoSection}> [cite: 98]
        <Text style={styles.userName}>Hung Nguyen</Text> [cite: 102]
        <Text style={styles.jobTitle}>Mobile developer</Text> [cite: 103]
        <Text style={styles.bio}>
          I have above 5 years of experience in native mobile apps development...
        </Text> [cite: 104]

        <TouchableOpacity style={styles.signOutBtn}>
          <Text style={styles.signOutText}>Sign Out</Text> [cite: 107]
        </TouchableOpacity>
      </View>
    </View>
  );
};
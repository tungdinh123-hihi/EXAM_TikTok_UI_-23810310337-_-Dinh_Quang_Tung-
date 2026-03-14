import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from 'react-native';
import { useAuth } from './AuthContext';

const HomeScreen = ({ navigation }) => {
  const { userPhone, logout } = useAuth(); // Lấy dữ liệu từ Context

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.inner}>
        <Text style={styles.welcomeText}>Chào mừng quay trở lại!</Text>
        <Text style={styles.infoText}>Số điện thoại của bạn:</Text>
        <Text style={styles.phoneNumber}>{userPhone || 'Chưa xác định'}</Text>
        
        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={() => { logout(); navigation.goBack(); }}
        >
          <Text style={{ color: 'red', fontWeight: 'bold' }}>Đăng xuất</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  welcomeText: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  infoText: { fontSize: 16, color: '#666' },
  phoneNumber: { fontSize: 24, fontWeight: 'bold', color: '#0033FF', marginVertical: 20 },
  logoutButton: { marginTop: 20, padding: 10 },
});

export default HomeScreen;
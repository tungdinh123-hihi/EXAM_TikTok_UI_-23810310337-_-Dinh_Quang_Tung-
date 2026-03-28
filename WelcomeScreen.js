import React from 'react';
import { StyleSheet, View, Text, ImageBackground, Image, TouchableOpacity, StatusBar } from 'react-native';

// Đảm bảo bạn đã có 2 file ảnh này trong thư mục assets
const backgroundImage = require('./assets/delivery_man.jpg'); 
const carrotLogo = require('./assets/carrot_logo.png'); 

// Thêm prop { navigation } vào đây để nhận "quyền" chuyển trang từ App.js
const WelcomeScreen = ({ navigation }) => {
  return (
    <>
      {/* Ẩn thanh trạng thái để ảnh nền full màn hình */}
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
      
      <ImageBackground
        source={backgroundImage}
        style={styles.backgroundImage}
        resizeMode="cover"
      >
        {/* Lớp phủ mờ để đảm bảo chữ nổi bật và dễ đọc */}
        <View style={styles.overlay} />

        <View style={styles.contentContainer}>
          <View style={styles.textBlock}>
            {/* Logo cà rốt */}
            <Image 
              source={carrotLogo} 
              style={styles.logo} 
              resizeMode="contain" 
            />

            {/* Tiêu đề chính */}
            <Text style={styles.title}>Welcome{'\n'}to our store</Text>

            {/* Đoạn mô tả */}
            <Text style={styles.subtitle}>
              Get your groceries in as fast as one hour
            </Text>
          </View>

          {/* Nút bấm Get Started */}
          <TouchableOpacity 
            style={styles.button} 
            activeOpacity={0.8}
            // Gọi lệnh chuyển sang màn hình có tên là 'SignIn'
            onPress={() => navigation.navigate('SignIn')} 
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </View>
      </ImageBackground>
    </>
  );
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.15)', // Lớp phủ đen mờ 15%
  },
  contentContainer: {
    flex: 1,
    justifyContent: 'flex-end', 
    paddingHorizontal: 25,
    paddingBottom: 60, 
  },
  textBlock: {
    alignItems: 'center', 
    marginBottom: 40, 
  },
  logo: {
    width: 60,
    height: 60,
    marginBottom: 20, 
  },
  title: {
    fontSize: 48,
    lineHeight: 56, 
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#F2F2F2', 
    textAlign: 'center',
    fontWeight: '400',
    lineHeight: 22,
    opacity: 0.8, 
  },
  button: {
    backgroundColor: '#53B175', 
    borderRadius: 15,
    paddingVertical: 18,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default WelcomeScreen;
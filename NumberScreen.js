import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  KeyboardAvoidingView, 
  Platform, 
  SafeAreaView,
  StatusBar
} from 'react-native';

// Import ảnh nền và icon lá cờ
const maskBg = require('./assets/backg.png'); 
const flagIcon = require('./assets/Group_6798.png'); 

const NumberScreen = ({ navigation }) => {
  const [phoneNumber, setPhoneNumber] = useState('');

  // Hàm xử lý chuyển trang để dùng chung cho cả nút bấm và phím Enter
  const handleNext = () => {
    // Chuyển sang màn hình nhập mã OTP (VerificationScreen)
    navigation.navigate('VerificationScreen');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* ẢNH NỀN PASTE MỜ: Được đặt tuyệt đối để nằm dưới các nội dung khác */}
      <Image source={maskBg} style={styles.backgroundImage} resizeMode="cover" />

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Nút Back */}
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Enter your mobile number</Text>
          <Text style={styles.label}>Mobile Number</Text>

          {/* Khung nhập liệu */}
          <View style={styles.inputContainer}>
            <Image source={flagIcon} style={styles.flagIcon} resizeMode="contain" />
            
            <Text style={styles.countryCode}>+880</Text>
            
            <TextInput 
              // Thêm outlineStyle: 'none' để không bị viền xanh khi click chuột trên Web
              style={[styles.textInput, Platform.OS === 'web' && { outlineStyle: 'none' }]}
              keyboardType="phone-pad"
              placeholder="Nhập số điện thoại..."
              placeholderTextColor="#C4C4C4"
              value={phoneNumber}
              onChangeText={setPhoneNumber}
              autoFocus={true} 
              returnKeyType="done"
              onSubmitEditing={handleNext} // Bấm Done/Enter trên bàn phím sẽ chuyển trang
            />
          </View>
        </View>

        {/* Nút Next nổi */}
        <View style={styles.fabContainer}>
          <TouchableOpacity 
            style={styles.fab} 
            activeOpacity={0.8}
            onPress={handleNext} // Bấm nút mũi tên xanh sẽ chuyển trang
          >
            <Text style={styles.fabIcon}>›</Text>
          </TouchableOpacity>
        </View>

      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FCFCFC', 
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: 350, 
    opacity: 0.8, 
  },
  container: {
    flex: 1,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10, 
    paddingBottom: 20,
    alignSelf: 'flex-start', 
    zIndex: 10, 
  },
  backIcon: {
    fontSize: 40,
    color: '#181725',
    lineHeight: 40,
    fontWeight: '300',
  },
  content: {
    flex: 1,
    paddingHorizontal: 25,
    zIndex: 10,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#181725',
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    color: '#7C7C7C',
    fontWeight: '600',
    marginBottom: 10,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    paddingBottom: 10,
  },
  flagIcon: {
    width: 35, 
    height: 25,
    borderRadius: 4,
    marginRight: 15,
  },
  countryCode: {
    fontSize: 18,
    color: '#181725',
    fontWeight: '500',
    marginRight: 10,
  },
  textInput: {
    flex: 1,
    fontSize: 18,
    color: '#181725',
    fontWeight: '500',
    paddingVertical: 0, 
  },
  fabContainer: {
    paddingHorizontal: 25,
    paddingBottom: Platform.OS === 'ios' ? 20 : 30,
    alignItems: 'flex-end', 
    zIndex: 10,
  },
  fab: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#53B175',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 5,
  },
  fabIcon: {
    fontSize: 35,
    color: '#FFFFFF',
    lineHeight: 35,
    marginLeft: 4, 
  },
});

export default NumberScreen;
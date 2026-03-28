import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  StatusBar
} from 'react-native';

// Import các ảnh từ thư mục assets
const maskBg = require('./assets/Mask_Group.png');
const flagIcon = require('./assets/Group_6798.png');
const googleBtn = require('./assets/google.png');
const facebookBtn = require('./assets/facebook.png');

// 1. Thêm prop { navigation } vào đây
const SignInScreen = ({ navigation }) => {
  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
        
        {/* Ảnh nền / Header phía trên */}
        <View style={styles.headerContainer}>
          <Image source={maskBg} style={styles.headerImage} resizeMode="cover" />
        </View>

        {/* Khu vực nội dung chính */}
        <View style={styles.contentContainer}>
          
          <Text style={styles.title}>Get your groceries{'\n'}with nectar</Text>

          {/* 2. Biến khung nhập liệu thành nút bấm chuyển sang màn hình NumberScreen */}
          <TouchableOpacity 
            style={styles.inputSection}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('NumberScreen')}
          >
            <Image source={flagIcon} style={styles.flagIcon} resizeMode="contain" />
            {/* Đổi TextInput thành Text vì màn hình này chỉ để hiển thị UI, màn hình sau mới gõ số */}
            <Text style={styles.fakePlaceholder}>Enter your phone number</Text>
          </TouchableOpacity>

          {/* Đường kẻ ngang hoặc Text ngăn cách */}
          <View style={styles.dividerContainer}>
            <Text style={styles.orText}>Or connect with social media</Text>
          </View>

          {/* 3. Thêm lệnh chuyển trang cho nút đăng nhập Google */}
          <TouchableOpacity 
            activeOpacity={0.8} 
            style={styles.socialButton}
            onPress={() => navigation.navigate('NumberScreen')}
          >
            <Image source={googleBtn} style={styles.socialImage} resizeMode="contain" />
          </TouchableOpacity>

          {/* Thêm lệnh chuyển trang cho nút đăng nhập Facebook */}
          <TouchableOpacity 
            activeOpacity={0.8} 
            style={styles.socialButton}
            onPress={() => navigation.navigate('NumberScreen')}
          >
            <Image source={facebookBtn} style={styles.socialImage} resizeMode="contain" />
          </TouchableOpacity>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFC', 
  },
  scrollContainer: {
    flexGrow: 1,
    paddingBottom: 40,
  },
  headerContainer: {
    width: '100%',
    height: 350, 
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 25,
    marginTop: -20, 
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#030303',
    lineHeight: 32,
    marginBottom: 30,
  },
  inputSection: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    paddingBottom: 10,
    marginBottom: 40,
  },
  flagIcon: {
    width: 60,
    height: 30,
    marginRight: 10,
  },
  // Thêm style cho thẻ Text giả làm TextInput
  fakePlaceholder: {
    flex: 1,
    fontSize: 18,
    color: '#7C7C7C',
  },
  dividerContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  orText: {
    fontSize: 14,
    color: '#828282',
    fontWeight: '500',
  },
  socialButton: {
    width: '100%',
    height: 60, 
    marginBottom: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  socialImage: {
    width: '100%',
    height: '100%',
  },
});

export default SignInScreen;
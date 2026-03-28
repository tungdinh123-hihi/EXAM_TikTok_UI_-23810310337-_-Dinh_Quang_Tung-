import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
  Platform,
  KeyboardAvoidingView
} from 'react-native';

// Import các ảnh cần thiết
const backg = require('./assets/backg.png');
// --- ĐÃ THAY ĐỔI: Sử dụng ảnh logo cà rốt mới bạn gửi ---
const logo = require('./assets/carrot_logo.png'); 

const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      {/* ẢNH NỀN MỜ PHỦ TOÀN MÀN HÌNH */}
      <Image source={backg} style={styles.backgroundImage} resizeMode="cover" />

      {/* Sử dụng KeyboardAvoidingView để bàn phím không che mất form */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
          <View style={styles.content}>
            
            {/* LOGO CÀ RỐT: Đã căn chỉnh kích thước theo ảnh mới */}
            <Image source={logo} style={styles.logo} resizeMode="contain" />

            {/* TIÊU ĐỀ (Giữ nguyên lỗi typo "Loging" theo mẫu) */}
            <View style={styles.headerTextContainer}>
              <Text style={styles.title}>Loging</Text>
              <Text style={styles.subtitle}>Enter your emails and password</Text>
            </View>

            {/* FORM NHẬP LIỆU */}
            <View style={styles.form}>
              
              {/* KHUNG NHẬP EMAIL */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email</Text>
                <TextInput 
                  style={[styles.textInput, Platform.OS === 'web' && { outlineStyle: 'none' }]}
                  placeholder="imshuvo97@gmail.com"
                  placeholderTextColor="#7C7C7C"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
              </View>

              {/* KHUNG NHẬP PASSWORD */}
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <View style={styles.passwordContainer}>
                  <TextInput 
                    style={[styles.textInput, { flex: 1 }, Platform.OS === 'web' && { outlineStyle: 'none' }]}
                    secureTextEntry={!showPassword} // Ẩn/hiện mật khẩu
                    value={password}
                    onChangeText={setPassword}
                  />
                  <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                    {/* Icon con mắt tạm thời, bạn có thể thay bằng Image */}
                    <Text style={styles.eyeIcon}>{showPassword ? '👁️' : '🔒'}</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* QUÊN MẬT KHẨU */}
              <TouchableOpacity style={styles.forgotBtn}>
                <Text style={styles.forgotText}>Forgot Password?</Text>
              </TouchableOpacity>

              {/* NÚT LOG IN */}
              <TouchableOpacity 
                style={styles.loginButton} 
                activeOpacity={0.8}
                onPress={() => console.log('Bấm Log In với:', email)}
              >
                <Text style={styles.loginButtonText}>Log In</Text>
              </TouchableOpacity>

              {/* CHƯA CÓ TÀI KHOẢN (Giữ nguyên "Singup") */}
              <View style={styles.signupContainer}>
                <Text style={styles.noAccountText}>Don't have an account? </Text>
                <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
                  <Text style={styles.signupLink}>Singup</Text>
                </TouchableOpacity>
              </View>

            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFFFFF', 
  },
  backgroundImage: {
    position: 'absolute',
    top: 0,
    width: '100%',
    height: '100%',
    opacity: 0.9,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center', // Căn form nằm giữa theo chiều dọc
  },
  content: {
    paddingHorizontal: 25,
    alignItems: 'center',
    paddingTop: 40,
  },
  logo: {
    // --- ĐÃ CẬP NHẬT KÍCH THƯỚC LOGO MỚI ---
    width: 60,
    height: 60,
    alignSelf: 'center',
    marginBottom: 60, // Khoảng cách tới chữ Loging
  },
  headerTextContainer: {
    width: '100%',
    alignItems: 'flex-start',
    marginBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#181725',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#7C7C7C',
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    paddingBottom: 5,
  },
  label: {
    fontSize: 16,
    color: '#7C7C7C',
    fontWeight: '600',
    marginBottom: 10,
  },
  textInput: {
    fontSize: 18,
    color: '#181725',
    paddingVertical: 5,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  eyeIcon: {
    fontSize: 18,
    color: '#7C7C7C',
  },
  forgotBtn: {
    alignSelf: 'flex-end',
    marginBottom: 30,
    marginTop: -10, // Kéo lên sát đường kẻ hơn
  },
  forgotText: {
    fontSize: 14,
    color: '#181725',
  },
  loginButton: {
    backgroundColor: '#53B175', 
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  loginButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  signupContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 30,
  },
  noAccountText: {
    fontSize: 14,
    color: '#181725',
    fontWeight: 'bold',
  },
  signupLink: {
    fontSize: 14,
    color: '#53B175',
    fontWeight: 'bold',
  },
});

export default LoginScreen;
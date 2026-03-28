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

const maskBg = require('./assets/backg.png'); 

const VerificationScreen = ({ navigation }) => {
  const [code, setCode] = useState('');

  const handleCodeChange = (text) => {
    const cleaned = text.replace(/[^0-9]/g, '').substring(0, 4);
    setCode(cleaned);
  };

  // Hàm điều hướng riêng biệt để đảm bảo không bị lỗi logic
  const goToLocation = () => {
    if (code.length === 4) {
      // Đảm bảo tên 'LocationScreen' khớp chính xác với name trong App.js
      navigation.navigate('LocationScreen'); 
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <Image source={maskBg} style={styles.backgroundImage} resizeMode="cover" />

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={styles.title}>Enter your 4-digit code</Text>
          <Text style={styles.label}>Code</Text>

          <TextInput 
            style={[
              styles.textInput, 
              Platform.OS === 'web' && { outlineStyle: 'none' }
            ]}
            keyboardType="number-pad" 
            placeholder="- - - -" 
            placeholderTextColor="#C4C4C4"
            maxLength={4} 
            value={code}
            onChangeText={handleCodeChange}
            autoFocus={true} 
            returnKeyType="done"
            onSubmitEditing={goToLocation} // Bấm Enter trên web/bàn phím sẽ chạy
          />
        </View>

        <View style={styles.bottomContainer}>
          <TouchableOpacity activeOpacity={0.7} onPress={() => console.log('Resend code...')}>
            <Text style={styles.resendText}>Resend Code</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={[
              styles.fab, 
              { backgroundColor: code.length === 4 ? '#53B175' : '#A1A1A1' }
            ]} 
            activeOpacity={0.8}
            disabled={code.length < 4} 
            onPress={goToLocation} // Bấm nút mũi tên sẽ chạy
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
  textInput: {
    fontSize: 24,
    color: '#181725',
    fontWeight: 'bold',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    paddingBottom: 10,
    letterSpacing: 15, 
  },
  bottomContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 25,
    paddingBottom: Platform.OS === 'ios' ? 20 : 40,
    zIndex: 10,
  },
  resendText: {
    fontSize: 18,
    color: '#53B175',
    fontWeight: '500',
  },
  fab: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
  },
  fabIcon: {
    fontSize: 35,
    color: '#FFFFFF',
    lineHeight: 35,
    marginLeft: 4, 
  },
});

export default VerificationScreen;
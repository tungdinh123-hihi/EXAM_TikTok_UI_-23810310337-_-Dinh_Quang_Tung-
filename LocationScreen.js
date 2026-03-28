import React from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  SafeAreaView, 
  StatusBar,
  ScrollView,
  Platform
} from 'react-native';

const backg = require('./assets/backg.png'); 
const illustrationImg = require('./assets/illustration.png'); 

const LocationScreen = ({ navigation }) => {

  // Tạo một hàm riêng để xử lý điều hướng cho chắc chắn
  const handleLoginNavigation = () => {
    // Tên 'Login' này phải khớp 100% với name="Login" trong App.js
    navigation.navigate('Login');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="transparent" translucent />
      
      <Image source={backg} style={styles.backgroundImage} resizeMode="cover" />

      <ScrollView contentContainerStyle={styles.scrollContainer} bounces={false}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>‹</Text>
        </TouchableOpacity>

        <View style={styles.content}>
          <Image 
            source={illustrationImg} 
            style={styles.illustration} 
            resizeMode="contain" 
          />

          <View style={styles.textBlock}>
            <Text style={styles.title}>Select Your Location</Text>
            <Text style={styles.subtitle}>
              Switch on your location to stay in tune with {'\n'}what’s happening in your area
            </Text>
          </View>

          <View style={styles.form}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Zone</Text>
              <TouchableOpacity style={styles.dropdownField} activeOpacity={0.6}>
                <Text style={styles.dropdownValue}>Banasree</Text>
                <Text style={styles.arrow}>⌄</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Your Area</Text>
              <TouchableOpacity style={styles.dropdownField} activeOpacity={0.6}>
                <Text style={styles.placeholder}>Types of your area</Text>
                <Text style={styles.arrow}>⌄</Text>
              </TouchableOpacity>
            </View>

            {/* NÚT SUBMIT ĐÃ ĐƯỢC FIX ĐIỀU HƯỚNG */}
            <TouchableOpacity 
              style={styles.submitButton} 
              activeOpacity={0.8}
              onPress={handleLoginNavigation} 
            >
              <Text style={styles.submitText}>Submit</Text>
            </TouchableOpacity>

          </View>
        </View>
      </ScrollView>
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
    opacity: 0.9,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  backButton: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
    paddingBottom: 10,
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
    alignItems: 'center',
    paddingHorizontal: 25,
  },
  illustration: {
    width: 220,
    height: 170,
    marginTop: 20,
    marginBottom: 30,
  },
  textBlock: {
    alignItems: 'center',
    marginBottom: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#181725',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: '#7C7C7C',
    textAlign: 'center',
    lineHeight: 22,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: 30,
  },
  label: {
    fontSize: 16,
    color: '#7C7C7C',
    fontWeight: '600',
    marginBottom: 8,
  },
  dropdownField: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E2E2',
    paddingBottom: 12,
  },
  dropdownValue: {
    fontSize: 18,
    color: '#181725',
  },
  placeholder: {
    fontSize: 18,
    color: '#B1B1B1',
  },
  arrow: {
    fontSize: 22,
    color: '#181725',
    marginTop: -5,
  },
  submitButton: {
    backgroundColor: '#53B175', 
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 10,
    marginBottom: 50,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  submitText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});

export default LocationScreen;
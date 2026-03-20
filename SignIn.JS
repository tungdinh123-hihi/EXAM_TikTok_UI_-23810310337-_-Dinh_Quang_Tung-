import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import CustomTextInput from '../components/CustomTextInput';
import IconButton from '../components/IconButton';

const SignInScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign In</Text>
      
      <CustomTextInput label="Email ID" placeholder="Enter your email here!" /> [cite: 45, 46]
      <CustomTextInput label="Password" placeholder="Enter your password here!" isPassword={true} /> [cite: 47, 49]
      
      <TouchableOpacity>
        <Text style={styles.forgotText}>For got password?</Text> [cite: 52]
      </TouchableOpacity>

      <TouchableOpacity style={styles.signInBtn}>
        <Text style={styles.signInBtnText}>Sign In</Text> [cite: 53]
      </TouchableOpacity>

      <Text style={styles.orText}>Or sign in with</Text> [cite: 54]
      
      <View style={styles.socialRow}>
        <IconButton title="Google" color="#fff" style={{borderWidth: 1}} /> [cite: 50]
        <IconButton title="Facebook" color="#3b5998" /> [cite: 55]
      </View>

      <Text style={styles.signUpText}>Not yet a member? <Text style={{color: 'orange'}}>Sign Up</Text></Text> [cite: 56]
    </View>
  );
};
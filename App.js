import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import WelcomeScreen from './WelcomeScreen';
import SignInScreen from './SignInScreen';
import NumberScreen from './NumberScreen'; 
import VerificationScreen from './VerificationScreen';
import LocationScreen from './LocationScreen'; 
import LoginScreen from './LoginScreen'; 

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Welcome" component={WelcomeScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
        <Stack.Screen name="NumberScreen" component={NumberScreen} /> 
        <Stack.Screen name="VerificationScreen" component={VerificationScreen} />
        
        {/* ĐẶT TÊN LÀ "LocationScreen" ĐỂ KHỚP VỚI LỆNH NAVIGATE TRONG VERIFICATION */}
        <Stack.Screen name="LocationScreen" component={LocationScreen} />
        
        {/* ĐẶT TÊN LÀ "Login" ĐỂ KHỚP VỚI NÚT SUBMIT Ở TRANG LOCATION */}
        <Stack.Screen name="Login" component={LoginScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
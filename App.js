import 'react-native-gesture-handler';
import React, { useState, createContext, useContext } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList, Button } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

export const AuthContext = createContext();

const SignInScreen = () => {
  const { setIsLoggedIn } = useContext(AuthContext);
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 20 }}>Sign In</Text>
      <TextInput placeholder="" style={styles.input} />
      <TextInput placeholder="" style={styles.input} secureTextEntry />
      <TouchableOpacity style={styles.buttonMain} onPress={() => setIsLoggedIn(true)}>
        <Text style={{ color: '#fff' }}>Sign In</Text>
      </TouchableOpacity>
    </View>
  );
};

const HomeScreen = () => (
  <View style={styles.container}>
    <Text style={styles.title}>Explorer</Text>
    <TextInput placeholder="Search for meals or area" style={styles.input} />
    <Text style={styles.section}>Top Categories</Text>
    <View style={{ flexDirection: 'row', justifyContent: 'space-around' }}>
      <Text>Pizza</Text><Text>Burgers</Text><Text>Steak</Text>
    </View>
  </View>
);

const ProfileScreen = () => {
  const { setIsLoggedIn } = useContext(AuthContext);
  return (
    <View style={styles.container}>
      <View style={styles.avatarPlaceholder} />
      <Text style={styles.userName}>1234</Text>
      <TouchableOpacity style={styles.buttonMain} onPress={() => setIsLoggedIn(false)}>
        <Text style={{ color: '#fff' }}>Sign Out</Text>
      </TouchableOpacity>
    </View>
  );
};

const AuthStack = createStackNavigator();
const MainTab = createBottomTabNavigator();

const AuthStackScreen = () => (
  <AuthStack.Navigator>
    <AuthStack.Screen name="SignIn" component={SignInScreen} />
  </AuthStack.Navigator>
);

const MainTabScreen = () => (
  <MainTab.Navigator>
    <MainTab.Screen name="Explorer" component={HomeScreen} />
    <MainTab.Screen name="Account" component={ProfileScreen} />
  </MainTab.Navigator>
);

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <AuthContext.Provider value={{ isLoggedIn, setIsLoggedIn }}>
      <NavigationContainer>
        {isLoggedIn ? <MainTabScreen /> : <AuthStackScreen />}
      </NavigationContainer>
    </AuthContext.Provider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff', justifyContent: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 15, borderRadius: 5 },
  buttonMain: { backgroundColor: 'orange', padding: 15, alignItems: 'center', borderRadius: 5 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  section: { fontSize: 18, fontWeight: 'bold', marginTop: 20 },
  avatarPlaceholder: { width: 100, height: 100, borderRadius: 50, backgroundColor: '#ddd', alignSelf: 'center', marginBottom: 10 },
  userName: { fontSize: 20, textAlign: 'center', marginBottom: 20 }
});
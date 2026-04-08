import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import colors from "../styles/colors";
import HomeScreen from "../screens/HomeScreen";
import ExploreScreen from "../screens/ExploreScreen";
import CartScreen from "../screens/CartScreen";
import FavouriteScreen from "../screens/FavouriteScreen";

const Tab = createBottomTabNavigator();

const homeIconCustom = require("../../assets/images/Vector.png");
const searchIconCustom = require("../../assets/images/search.png");
const bookmarkIconCustom = require("../../assets/images/bookmark.png");
const userIconCustom = require("../../assets/images/user.png");
const storeIconCustom = require("../../assets/images/store.png");

function TabIcon({ icon, customIcon, label, focused }) {
  return (
    <View style={styles.tabItem}>
      {customIcon ? (
        customIcon
      ) : (
        <Text style={[styles.tabIcon, focused && styles.tabIconActive]}>
          {icon}
        </Text>
      )}
      <Text style={[styles.tabLabel, focused && styles.tabLabelActive]}>
        {label}
      </Text>
    </View>
  );
}

export default function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="ShopTab"
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
      }}
    >
      {/* 1. Shop - Điều hướng bình thường */}
      <Tab.Screen
        name="ShopTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              customIcon={
                <Image
                  source={storeIconCustom}
                  style={[
                    styles.tabImage,
                    { tintColor: focused ? colors.primary : "#181725" }, 
                  ]}
                  resizeMode="contain"
                />
              }
              label="Home"
              focused={focused}
            />
          ),
        }}
      />

      {/* 2. Explore - Điều hướng bình thường */}
      <Tab.Screen
        name="ExploreTab"
        component={ExploreScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              customIcon={
                <Image
                  source={searchIconCustom}
                  style={[
                    styles.tabImage,
                    { tintColor: focused ? colors.primary : "#181725" }, 
                  ]}
                  resizeMode="contain"
                />
              }
              label="Explore"
              focused={focused}
            />
          ),
        }}
      />

      {/* 3. Cart - BỎ ĐIỀU HƯỚNG */}
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              customIcon={
                <Image
                  source={homeIconCustom}
                  style={[
                    styles.tabImage,
                    { tintColor: focused ? colors.primary : "#181725" }, 
                  ]}
                  resizeMode="contain"
                />
              }
              label="Cart"
              focused={focused}
            />
          ),
        }}
      />

      {/* 4. Favourite - BỎ ĐIỀU HƯỚNG */}
      <Tab.Screen
        name="FavouriteTab"
        component={FavouriteScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              customIcon={
                <Image
                  source={bookmarkIconCustom}
                  style={[
                    styles.tabImage,
                    { tintColor: focused ? colors.primary : "#181725" }, 
                  ]}
                  resizeMode="contain"
                />
              }
              label="Favourite"
              focused={focused}
            />
          ),
        }}
        
      />

      {/* 5. Account - BỎ ĐIỀU HƯỚNG */}
      <Tab.Screen
        name="AccountTab"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon
              customIcon={
                <Image
                  source={userIconCustom}
                  style={[
                    styles.tabImage,
                    { tintColor: focused ? colors.primary : "#181725" }, 
                  ]}
                  resizeMode="contain"
                />
              }
              label="Account"
              focused={focused}
            />
          ),
        }}
        listeners={{
          tabPress: (e) => {
            e.preventDefault(); // Chặn hành động chuyển trang
          },
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: 78,
    paddingTop: 8,
    paddingBottom: 10,
    backgroundColor: "#FFFFFF",
    borderTopWidth: 0,
    elevation: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: -2 },
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    position: "absolute",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
    minWidth: 58,
  },
  tabIcon: {
    fontSize: 20,
    color: "#181725",
    marginBottom: 2,
  },
  tabIconActive: {
    color: colors.primary,
  },
  tabImage: {
    width: 24,
    height: 24,
    marginBottom: 4,
  },
  tabLabel: {
    fontSize: 12,
    color: "#181725",
    fontWeight: "500",
  },
  tabLabelActive: {
    color: colors.primary,
  },
});
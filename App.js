
import { View, Image, StyleSheet, StatusBar } from "react-native";
import React, { useEffect } from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { FontProvider } from "./src/context/FontContext";
import PreviewScreen from "./src/screens/PreviewScreen";
import WelcomeScreen from "./src/screens/WelcomeScreen";
import HomeScreen from "./src/screens/HomeScreen";
import SessionScreen from "./src/screens/SessionScreen";
import CustomScreen from "./src/screens/CustomScreen";
import { StatsProvider } from './src/context/StatsContext';
import SessionCustomScreen from "./src/screens/SessionCustomScreen";
import ProgressScreen from "./src/screens/ProgressScreen";
import SettingsScreen from "./src/screens/SettingsScreen";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const rest = require("./assets/tab/rest.png");
const custom = require("./assets/tab/custom.png");
const progress = require("./assets/tab/progress.png");
const settings = require("./assets/tab/settings.png");

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused }) => {
          let icon;
          let iconOpacity = focused ? 1 : 0.6;

          if (route.name === "HomeTab") {
            icon = rest;
          } else if (route.name === "Custom") {
            icon = custom;
          } else if (route.name === "Progress") {
            icon = progress;
          } else if (route.name === "Settings") {
            icon = settings;
          } 
          
          return (
            <View style={styles.iconWrapper}>
               <Image source={icon} style={[styles.icon, { opacity: iconOpacity }]} />
            </View>
          );
        },
        tabBarStyle: styles.tabBar,
        tabBarShowLabel: false,
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Custom" component={CustomScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Progress" component={ProgressScreen} options={{ headerShown: false }} />
      <Tab.Screen name="Settings" component={SettingsScreen} options={{ headerShown: false }} />
    </Tab.Navigator>
  );
};

export default function App() {

  return (
    <StatsProvider>
    <FontProvider>
      <NavigationContainer>
      <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator initialRouteName="Preview">
          <Stack.Screen name="Preview" component={PreviewScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
          <Stack.Screen name="Home" component={TabNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="Session" component={SessionScreen} options={{ headerShown: false }} />
          <Stack.Screen name="SessionCustom" component={SessionCustomScreen} options={{ headerShown: false }} />
        </Stack.Navigator>
      </NavigationContainer>
    </FontProvider>
    </StatsProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#101326", 
    position: "absolute",
    height: 70,
    marginHorizontal: 10,
    marginBottom: 20,
    borderRadius: 20,
  },
  iconWrapper: {
    marginTop: 30,
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    resizeMode: "contain",
  },
  activeIndicator: {

  },
});

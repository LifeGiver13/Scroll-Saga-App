import React from 'react';
import { StatusBar, StyleSheet, Text } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from './src/screens/HomeScreen';
import ListingsScreen from './src/screens/ListingsScreen';
import LoginScreen from './src/screens/LoginScreen';
import RegistrationScreen from './src/screens/RegistrationScreen';
import NovelDetailsScreen from './src/screens/NovelDetailsScreen';
import ChaptersScreen from './src/screens/ChaptersScreen';
import AccountScreen from './src/screens/AccountScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TAB_ACTIVE_COLOR = '#111827';
const TAB_INACTIVE_COLOR = '#6b7280';

const homeTabOptions = {
  title: 'Home',
  tabBarIcon: ({ color }) => <TabIcon color={color} symbol="🏠" />,
};

const exploreTabOptions = {
  title: 'Explore',
  tabBarIcon: ({ color }) => <TabIcon color={color} symbol="🔥" />,
};

const accountTabOptions = {
  title: 'Account',
  tabBarIcon: ({ color }) => <TabIcon color={color} symbol="👤" />,
};

function TabIcon({ symbol, color }) {
  const tintStyle =
    color === TAB_ACTIVE_COLOR ? styles.tabIconActive : styles.tabIconInactive;
  return <Text style={[styles.tabIcon, tintStyle]}>{symbol}</Text>;
}

function MainTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={{
        tabBarActiveTintColor: TAB_ACTIVE_COLOR,
        tabBarInactiveTintColor: TAB_INACTIVE_COLOR,
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarStyle: {
          height: 64,
          paddingBottom: 8,
          paddingTop: 8,
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
          backgroundColor: '#ffffff',
        },
        headerStyle: {
          backgroundColor: '#ffffff',
        },
        headerTitleStyle: {
          color: '#111827',
          fontWeight: '700',
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={homeTabOptions}
      />
      <Tab.Screen
        name="Explore"
        component={ListingsScreen}
        options={exploreTabOptions}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={accountTabOptions}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <Stack.Navigator
        initialRouteName="MainTabs"
        screenOptions={{
          headerStyle: {
            backgroundColor: '#ffffff',
          },
          headerTitleStyle: {
            color: '#111827',
            fontWeight: '700',
          },
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: 'Login' }}
        />
        <Stack.Screen
          name="Register"
          component={RegistrationScreen}
          options={{ title: 'Create Account' }}
        />
        <Stack.Screen
          name="NovelDetails"
          component={NovelDetailsScreen}
          options={{ title: 'Novel Details' }}
        />
        <Stack.Screen
          name="Chapters"
          component={ChaptersScreen}
          options={{ title: 'Reader' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabIcon: {
    fontSize: 18,
  },
  tabIconActive: {
    color: TAB_ACTIVE_COLOR,
  },
  tabIconInactive: {
    color: TAB_INACTIVE_COLOR,
  },
});

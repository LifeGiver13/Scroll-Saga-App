import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../ScrollSagaProject/src/screens/LoginScreen.jsx'
import ListingsScreen from '../ScrollSagaProject/src/screens/ListingsScreen.jsx';
import ChaptersScreen from '../ScrollSagaProject/src/screens/ChaptersScreen.jsx';
import NovelDetailsScreen from '../ScrollSagaProject/src/screens/NovelDetailsScreen.jsx'
import HomeScreen from '../ScrollSagaProject/src/screens/HomeScreen.jsx'
import RegistrationScreen from '../ScrollSagaProject/src/screens/RegistrationScreen.jsx'
import AsyncStorage from '@react-native-async-storage/async-storage';

const Stack = createNativeStackNavigator();

export default function App() {

 


  return (
    
    <NavigationContainer>
    <Stack.Navigator initialRouteName={'Home'}>      

        <Stack.Screen
        name='Home'
        component={HomeScreen}
        options={{headerShown: false}}  
        />
        {/* Ath */}
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ title: 'Login'}} 
        />
        <Stack.Screen
        name='Register'
        component= {RegistrationScreen}
        options={{title: 'Registration'}}
        />
        {/* novel screens */}
        <Stack.Screen 
          name="Listings" 
          component={ListingsScreen} 
          options={{ title: 'Trend' }} 
        />
        <Stack.Screen
        name='Chapters'
        component={ChaptersScreen}
        options={{title: 'Chapters'}}
        />
        <Stack.Screen name="NovelDetails" 
        component={NovelDetailsScreen}    
        options={{title: 'Novel Details'}}
 />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

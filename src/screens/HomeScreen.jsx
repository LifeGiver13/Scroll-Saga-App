
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
export default function HomeScreen({ navigation }) {
  return (

    <ScrollView contentContainerStyle={styles.container}>
      {/* Logo */}
      <Image
        source={require('../images/logo.png')} 
        style={styles.logo}
        resizeMode="contain"
      />
         {/* Description below */}
      <View style={styles.descriptionContainer}>
        <Text style={styles.descriptionTitle}>Welcome to Scroll Saga</Text>
        <Text style={styles.descriptionText}>
          Discover amazing novels, track your progress, and join the Scroll Saga community.
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Listings')}>
          <Text style={styles.buttonText}>Browse Novels</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Register')}>
          <Text style={styles.buttonText}>Register</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Login')}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>
      </View>

   
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor:'#3a2a1f',
    alignItems: 'center',
  },
  logo: {
    width: 200,
    height: 120,
    marginBottom: 30,
    backgroundColor: '#3a2a1f',
    paddingLeft:10,
    paddingRight: 10,
    width: '100%',
    borderRadius:8
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 30,
  },
  button: {
    backgroundColor:  '#f4e1c1', 
    paddingVertical: 14,
    borderRadius: 8,
    marginVertical: 6,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },
  buttonText: {
    color: '#000',
    fontSize: 16,
    fontWeight: '600',
  },
  descriptionContainer: {
    width: '100%',
    backgroundColor: '#f4e1c1',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20
  },
  descriptionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  descriptionText: {
    fontSize: 16,
    lineHeight: 24,
    textAlign: 'center',
    color: '#555',
  },
});
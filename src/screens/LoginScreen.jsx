import React, { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import backgroundImg from '../images/bkground.png'

export default function LoginScreen() {
  const [form, setForm] = useState({ user_id: '', username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigation = useNavigation();

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    setSuccess('');

    if (!form.username || !form.password) {
      setError('Both fields are required.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("https://lifegiver13.pythonanywhere.com/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json(); 

      console.log("API Response:", data);  

      if (!res.ok || data.status !== 'success') {
        throw new Error(data.message || 'Login failed');
      }

      setForm(prev => ({ ...prev, user_id: data.user_id }));

      await AsyncStorage.setItem('loggedIn', 'true');
      await AsyncStorage.setItem('userId', data.user_id.toString());
      await AsyncStorage.setItem('username', form.username);
      await AsyncStorage.setItem('user', JSON.stringify({ user_id: data.user_id, username: form.username }));

      setSuccess('Login successful!');
      Alert.alert('Login Successful', `Welcome, ${data.username}!`); 

      navigation.navigate('Listings');

    } catch (err) {
      setError(err.message); 
      Alert.alert('Login Failed', err.message); 
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>
      <Text style={styles.subtitle}>Fill in the form below to login.</Text>
      <Text style={styles.subtitle}>
        Don’t have an account?{' '}
        <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
          Register
        </Text>
      </Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={form.username}
        onChangeText={text => handleChange('username', text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.password}
        onChangeText={text => handleChange('password', text)}
      />

      <Pressable style={styles.button} onPress={handleSubmit} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Logging in...' : 'Login'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#f4e1c1', 
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
    color: '#3a2a1f',  
    fontFamily: 'Times New Roman',  
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 8,
    textAlign: 'center',
    color: '#6f4f2f', 
    fontFamily: 'Georgia',
  },
  link: {
    color: '#7f3f00', 
    textDecorationLine: 'underline',
    fontFamily: 'Georgia',
  },
  input: {
    backgroundColor: '#3a2a1f',
    padding: 12,
    marginVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#a88f5d', 
    fontFamily: 'Georgia', 
    color: '#fff', 
  },
  button: {
    backgroundColor: '#3a2a1f', 
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 12,
    borderWidth: 1,
    borderColor: '#a88f5d', 
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
    fontFamily: 'Georgia',  
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginVertical: 4,
  },
  success: {
    color: 'green',
    textAlign: 'center',
    marginVertical: 4,
  },
});

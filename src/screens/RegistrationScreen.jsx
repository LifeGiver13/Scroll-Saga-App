import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
} from 'react-native';
// import * as ImagePicker from 'expo-image-picker'; // or react-native-image-picker

export default function RegistrationScreen({ navigation }) {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    confirm_password: '',
    bio: '',
    profile_photo: null,
  });

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

      const handlePhoto = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
          mediaTypes: ImagePicker.MediaTypeOptions.Images,
          base64: true,
          quality: 0.7,
        });

    if (!result.canceled) {
      const base64Image = `data:image/jpeg;base64,${result.assets[0].base64}`;
      setForm((prev) => ({ ...prev, profile_photo: base64Image }));
    }
  };

  const handleSubmit = async () => {
    setSuccess('');
    setError('');
    setLoading(true);

    try {
      // Client-side validation
      if (!form.username || !form.email || !form.password || !form.confirm_password) {
        setError('All fields are required.');
        setLoading(false);
        return;
      }
      if (form.password !== form.confirm_password) {
        setError('Passwords do not match.');
        setLoading(false);
        return;
      }
      if (form.profile_photo && !form.profile_photo.startsWith('data:image/')) {
        setError('Invalid profile photo format.');
        setLoading(false);
        return;
      }

      // API call
      const res = await fetch('https://lifegiver13.pythonanywhere.com/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSuccess(data.message);
      setForm({
        username: '',
        email: '',
        password: '',
        confirm_password: '',
        bio: '',
        profile_photo: null,
      });

      setTimeout(() => {
        navigation.navigate('Login');
      }, 1500);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Register</Text>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      {success ? <Text style={styles.success}>{success}</Text> : null}

      <TextInput
        style={styles.input}
        placeholder="Username"
        value={form.username}
        onChangeText={(text) => handleChange('username', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        keyboardType="email-address"
        value={form.email}
        onChangeText={(text) => handleChange('email', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.password}
        onChangeText={(text) => handleChange('password', text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Confirm Password"
        secureTextEntry
        value={form.confirm_password}
        onChangeText={(text) => handleChange('confirm_password', text)}
      />
      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Your bio..."
        multiline
        value={form.bio}
        onChangeText={(text) => handleChange('bio', text)}
      />

      <TouchableOpacity style={styles.photoButton} onPress={handlePhoto}>
        <Text style={styles.photoButtonText}>
          {form.profile_photo ? 'Change Photo' : 'Upload Profile Photo'}
        </Text>
      </TouchableOpacity>
        {/* 
      {form.profile_photo && (
        <Image source={{ uri: form.profile_photo }} style={styles.previewPhoto} />
      )} */}

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit} disabled={loading}>
        {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Register</Text>}
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.loginLink}>Already have an account? Login</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f4e1c1',
    alignItems: 'center',
    flexGrow: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    width: '100%',
    backgroundColor: '#3a2a1f',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    color:'#fff'
  },
  photoButton: {
    backgroundColor: '#3a2a1f',
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    alignItems: 'center',
  },
  photoButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
  previewPhoto: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 15,
  },
  submitButton: {
    backgroundColor: '#3a2a1f',
    padding: 14,
    borderRadius: 8,
    width: '100%',
    alignItems: 'center',
    marginBottom: 10,
  },
  submitText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loginLink: {
    color: '#fff',
    marginTop: 10,
    fontWeight: 'bold',
  },
  error: {
    color: 'red',
    marginBottom: 10,
  },
  success: {
    color: 'green',
    marginBottom: 10,
  },
 
});
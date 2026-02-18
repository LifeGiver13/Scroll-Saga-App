import React, { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_ENDPOINTS, buildApiUrl } from '../constants/api';

const initialForm = {
  username: '',
  email: '',
  password: '',
  confirm_password: '',
  bio: '',
  profile_photo: '',
};

export default function RegistrationScreen({ navigation }) {
  const [form, setForm] = useState(initialForm);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (key, value) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async () => {
    setSuccess('');
    setError('');

    if (!form.username || !form.email || !form.password || !form.confirm_password) {
      setError('Username, email, password, and confirm password are required.');
      return;
    }

    if (!form.email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.password !== form.confirm_password) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    try {
      const payload = {
        ...form,
        profile_photo: form.profile_photo.trim() || null,
      };

      const response = await fetch(buildApiUrl(API_ENDPOINTS.register), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      setSuccess(data.message || 'Registration successful.');
      setForm(initialForm);
      Alert.alert('Registration complete', data.message || 'You can now login.');
      navigation.replace('Login');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Join Scroll Saga and start saving progress.</Text>

          {error ? <Text style={styles.error}>{error}</Text> : null}
          {success ? <Text style={styles.success}>{success}</Text> : null}

          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#9ca3af"
            autoCapitalize="none"
            value={form.username}
            onChangeText={text => handleChange('username', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#9ca3af"
            autoCapitalize="none"
            keyboardType="email-address"
            value={form.email}
            onChangeText={text => handleChange('email', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            value={form.password}
            onChangeText={text => handleChange('password', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Confirm Password"
            placeholderTextColor="#9ca3af"
            secureTextEntry
            value={form.confirm_password}
            onChangeText={text => handleChange('confirm_password', text)}
          />
          <TextInput
            style={[styles.input, styles.bioInput]}
            placeholder="Bio (optional)"
            placeholderTextColor="#9ca3af"
            multiline
            value={form.bio}
            onChangeText={text => handleChange('bio', text)}
          />
          <TextInput
            style={styles.input}
            placeholder="Profile photo URL or base64 (optional)"
            placeholderTextColor="#9ca3af"
            value={form.profile_photo}
            onChangeText={text => handleChange('profile_photo', text)}
          />

          <Pressable style={styles.primaryButton} onPress={handleSubmit} disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#ffffff" />
            ) : (
              <Text style={styles.primaryButtonText}>Register</Text>
            )}
          </Pressable>

          <Pressable
            style={styles.secondaryButton}
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.secondaryButtonText}>Already have an account? Login</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  content: {
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 18,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    marginTop: 6,
    marginBottom: 12,
    color: '#6b7280',
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 10,
    paddingVertical: 11,
    paddingHorizontal: 12,
    marginBottom: 10,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  bioInput: {
    minHeight: 84,
    textAlignVertical: 'top',
  },
  error: {
    color: '#dc2626',
    marginBottom: 10,
  },
  success: {
    color: '#16a34a',
    marginBottom: 10,
  },
  primaryButton: {
    marginTop: 2,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#ef4444',
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  secondaryButton: {
    marginTop: 10,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  secondaryButtonText: {
    color: '#111827',
    fontWeight: '600',
  },
});

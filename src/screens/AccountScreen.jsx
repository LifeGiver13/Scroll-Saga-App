import React, { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function AccountScreen({ navigation }) {
  const [profile, setProfile] = useState({
    loading: true,
    loggedIn: false,
    username: '',
    userId: '',
  });

  const loadProfile = useCallback(async () => {
    try {
      const [loggedIn, username, userId] = await AsyncStorage.multiGet([
        'loggedIn',
        'username',
        'userId',
      ]);

      const isLoggedIn = loggedIn?.[1] === 'true';

      setProfile({
        loading: false,
        loggedIn: isLoggedIn,
        username: username?.[1] || '',
        userId: userId?.[1] || '',
      });
    } catch (error) {
      setProfile({
        loading: false,
        loggedIn: false,
        username: '',
        userId: '',
      });
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadProfile();
    }, [loadProfile]),
  );

  const goToAuth = screen => {
    navigation.getParent()?.navigate(screen);
  };

  const handleLogout = async () => {
    await AsyncStorage.multiRemove(['loggedIn', 'userId', 'username', 'user']);
    await loadProfile();
    Alert.alert('Logged out', 'Your session has been cleared.');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {profile.loggedIn ? profile.username.slice(0, 1).toUpperCase() : '?'}
          </Text>
        </View>
        <Text style={styles.title}>
          {profile.loading ? 'Loading profile...' : profile.loggedIn ? 'Welcome back' : 'Guest account'}
        </Text>
        <Text style={styles.subtitle}>
          {profile.loggedIn
            ? `${profile.username || 'Reader'} - ID ${profile.userId || 'N/A'}`
            : 'Login or create an account to save your progress.'}
        </Text>

        {profile.loggedIn ? (
          <>
            <Pressable style={styles.primaryButton} onPress={() => navigation.navigate('Explore')}>
              <Text style={styles.primaryButtonText}>Continue Exploring</Text>
            </Pressable>
            <Pressable style={styles.secondaryButton} onPress={handleLogout}>
              <Text style={styles.secondaryButtonText}>Log out</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Pressable style={styles.primaryButton} onPress={() => goToAuth('Login')}>
              <Text style={styles.primaryButtonText}>Login</Text>
            </Pressable>
            <Pressable
              style={styles.secondaryButton}
              onPress={() => goToAuth('Register')}
            >
              <Text style={styles.secondaryButtonText}>Create account</Text>
            </Pressable>
          </>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 16,
  },
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 18,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
  avatarText: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '700',
  },
  title: {
    marginTop: 14,
    fontSize: 22,
    fontWeight: '800',
    color: '#111827',
  },
  subtitle: {
    marginTop: 6,
    color: '#6b7280',
    lineHeight: 20,
  },
  primaryButton: {
    marginTop: 18,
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
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  secondaryButtonText: {
    color: '#111827',
    fontWeight: '600',
  },
});

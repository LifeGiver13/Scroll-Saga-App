import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_ENDPOINTS, buildApiUrl, buildImageUrl } from '../constants/api';

export default function HomeScreen({ navigation }) {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const loadHighlights = async () => {
      try {
        const response = await fetch(buildApiUrl(API_ENDPOINTS.novels), {
          method: 'GET',
        });

        if (!response.ok) {
          throw new Error('Could not load highlights');
        }

        const data = await response.json();
        if (isMounted) {
          setNovels(data.slice(0, 8));
        }
      } catch (error) {
        if (isMounted) {
          setNovels([]);
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadHighlights();

    return () => {
      isMounted = false;
    };
  }, []);

  const openLogin = () => {
    navigation.getParent()?.navigate('Login');
  };

  const openRegister = () => {
    navigation.getParent()?.navigate('Register');
  };

  const openExplore = () => {
    navigation.navigate('Explore');
  };

  const openNovel = novel => {
    navigation.getParent()?.navigate('NovelDetails', {
      novelId: novel.novel_id,
      novelTitle: novel.novel_title,
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.heroCard}>
          <Image
            source={require('../images/logo.png')}
            style={styles.logo}
            resizeMode="contain"
          />
          <Text style={styles.heroTitle}>Scroll Saga</Text>
          <Text style={styles.heroSubtitle}>
            Read epic stories in a clean, feed-first app experience.
          </Text>

          <View style={styles.heroButtons}>
            <Pressable style={styles.primaryButton} onPress={openExplore}>
              <Text style={styles.primaryButtonText}>Start Exploring</Text>
            </Pressable>
            <Pressable style={styles.ghostButton} onPress={openLogin}>
              <Text style={styles.ghostButtonText}>Login</Text>
            </Pressable>
            <Pressable style={styles.ghostButton} onPress={openRegister}>
              <Text style={styles.ghostButtonText}>Create Account</Text>
            </Pressable>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Trending Right Now</Text>

        {loading ? (
          <ActivityIndicator size="large" color="#111827" />
        ) : novels.length === 0 ? (
          <Text style={styles.emptyText}>
            No highlights yet. Open Explore to refresh listings.
          </Text>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View style={styles.row}>
              {novels.map(novel => (
                <Pressable
                  key={novel.novel_id}
                  style={styles.previewCard}
                  onPress={() => openNovel(novel)}
                >
                  <Image
                    source={{ uri: buildImageUrl(novel.cover_image) }}
                    style={styles.previewImage}
                  />
                  <Text style={styles.previewTitle} numberOfLines={2}>
                    {novel.novel_title}
                  </Text>
                  <Text style={styles.previewMeta} numberOfLines={1}>
                    {novel.author}
                  </Text>
                </Pressable>
              ))}
            </View>
          </ScrollView>
        )}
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
    paddingBottom: 24,
  },
  heroCard: {
    borderRadius: 16,
    backgroundColor: '#111827',
    padding: 16,
    marginBottom: 20,
  },
  logo: {
    width: '100%',
    height: 90,
    marginBottom: 8,
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 26,
    fontWeight: '800',
  },
  heroSubtitle: {
    color: '#d1d5db',
    marginTop: 8,
    lineHeight: 20,
  },
  heroButtons: {
    marginTop: 16,
  },
  primaryButton: {
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
    backgroundColor: '#ef4444',
    marginBottom: 10,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontWeight: '700',
    fontSize: 15,
  },
  ghostButton: {
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#374151',
    backgroundColor: '#1f2937',
    marginBottom: 10,
  },
  ghostButtonText: {
    color: '#f3f4f6',
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 12,
  },
  row: {
    flexDirection: 'row',
  },
  previewCard: {
    width: 170,
    backgroundColor: '#ffffff',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    padding: 10,
    marginRight: 12,
  },
  previewImage: {
    width: '100%',
    height: 190,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f3f4f6',
  },
  previewTitle: {
    color: '#111827',
    fontWeight: '700',
    fontSize: 14,
  },
  previewMeta: {
    marginTop: 4,
    color: '#6b7280',
    fontSize: 12,
  },
  emptyText: {
    color: '#6b7280',
  },
});

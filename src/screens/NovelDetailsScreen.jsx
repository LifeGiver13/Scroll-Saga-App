import React, { useCallback, useEffect, useMemo, useState } from 'react';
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

export default function NovelDetailsScreen({ route, navigation }) {
  const { novelId, novelTitle } = route.params ?? {};

  const [novel, setNovel] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDetails = useCallback(async () => {
    if (!novelId || !novelTitle) {
      setError('Missing novel information.');
      setLoading(false);
      return;
    }

    try {
      setError('');

      const response = await fetch(
        buildApiUrl(API_ENDPOINTS.novelDetails(novelId, novelTitle)),
        {
          headers: { Accept: 'application/json' },
        },
      );

      if (!response.ok) {
        throw new Error('Failed to fetch novel details');
      }

      const data = await response.json();
      setNovel(data.novel ?? null);
      setChapters(data.chapters ?? []);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
    }
  }, [novelId, novelTitle]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  const chapterCount = useMemo(() => chapters.length, [chapters]);

  const openChapter = chapter => {
    navigation.navigate('Chapters', {
      chapter,
      chapters,
    });
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator size="large" color="#ef4444" />
      </SafeAreaView>
    );
  }

  if (error || !novel) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.errorTitle}>Could not load this novel</Text>
        <Text style={styles.errorText}>{error || 'Unknown error'}</Text>
        <Pressable style={styles.retryButton} onPress={fetchDetails}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topCard}>
          <Image
            source={{ uri: buildImageUrl(novel.cover_image) }}
            style={styles.cover}
          />

          <View style={styles.info}>
            <Text style={styles.title}>{novel.novel_title}</Text>
            <Text style={styles.author}>By {novel.author}</Text>
            <Text style={styles.meta}>{novel.genre}</Text>
            <Text style={styles.meta}>{novel.theme}</Text>
            <Text style={styles.meta}>Chapters: {chapterCount}</Text>

            <View style={styles.readButtons}>
              <Pressable
                style={[styles.readButton, chapterCount === 0 && styles.disabledButton]}
                disabled={chapterCount === 0}
                onPress={() => openChapter(chapters[0])}
              >
                <Text style={styles.readButtonText}>Read First</Text>
              </Pressable>
              <Pressable
                style={[styles.readButton, chapterCount === 0 && styles.disabledButton]}
                disabled={chapterCount === 0}
                onPress={() => openChapter(chapters[chapterCount - 1])}
              >
                <Text style={styles.readButtonText}>Read Latest</Text>
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.descriptionCard}>
          <Text style={styles.sectionTitle}>About this novel</Text>
          <Text style={styles.description}>{novel.description}</Text>
        </View>

        <View style={styles.chapterCard}>
          <Text style={styles.sectionTitle}>Jump to chapter</Text>
          <View style={styles.chapterLinks}>
            {chapters.map(chapter => (
              <Pressable
                key={chapter.chapter_id}
                style={styles.chapterLink}
                onPress={() => openChapter(chapter)}
              >
                <Text style={styles.chapterText}>{chapter.chapter_number}</Text>
              </Pressable>
            ))}
          </View>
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
    paddingBottom: 24,
  },
  centered: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  errorText: {
    marginTop: 8,
    color: '#6b7280',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 14,
    borderRadius: 10,
    backgroundColor: '#ef4444',
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  topCard: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
  },
  cover: {
    width: 120,
    height: 180,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  author: {
    marginTop: 4,
    color: '#4b5563',
    fontWeight: '600',
  },
  meta: {
    marginTop: 4,
    color: '#6b7280',
    fontSize: 13,
  },
  readButtons: {
    marginTop: 12,
  },
  readButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 8,
  },
  disabledButton: {
    backgroundColor: '#9ca3af',
  },
  readButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  descriptionCard: {
    marginTop: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
  },
  chapterCard: {
    marginTop: 14,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
    padding: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#111827',
    marginBottom: 8,
  },
  description: {
    color: '#374151',
    lineHeight: 22,
  },
  chapterLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  chapterLink: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fee2e2',
    marginRight: 8,
    marginBottom: 8,
  },
  chapterText: {
    fontWeight: '700',
    color: '#991b1b',
  },
});

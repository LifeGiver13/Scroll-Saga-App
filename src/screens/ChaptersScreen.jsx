import React, { useMemo, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function ChaptersScreen({ route }) {
  const { chapter, chapters } = route.params ?? {};
  const availableChapters = useMemo(
    () => (Array.isArray(chapters) ? chapters : []),
    [chapters],
  );

  const initialIndex = Math.max(
    availableChapters.findIndex(c => c.chapter_id === chapter?.chapter_id),
    0,
  );
  const [index, setIndex] = useState(initialIndex);

  if (!chapter || availableChapters.length === 0) {
    return (
      <SafeAreaView style={styles.fallback}>
        <Text style={styles.fallbackTitle}>No chapter data available.</Text>
        <Text style={styles.fallbackText}>
          Return to the novel details screen and open a chapter again.
        </Text>
      </SafeAreaView>
    );
  }

  const current = availableChapters[index];
  const paragraphs = (current?.content || '')
    .split(/\n{2,}/)
    .map(item => item.trim())
    .filter(Boolean);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.title}>{current.chapter_name}</Text>
        <Text style={styles.counter}>
          Chapter {index + 1} of {availableChapters.length}
        </Text>
      </View>

      <ScrollView style={styles.readerCard} contentContainerStyle={styles.readerContent}>
        {paragraphs.length > 0 ? (
          paragraphs.map((paragraph, paragraphIndex) => (
            <Text key={`${current.chapter_id}-${paragraphIndex}`} style={styles.paragraph}>
              {paragraph}
            </Text>
          ))
        ) : (
          <Text style={styles.paragraph}>{current.content}</Text>
        )}
      </ScrollView>

      <View style={styles.nav}>
        <Pressable
          style={[styles.navButton, index === 0 && styles.navButtonDisabled]}
          disabled={index === 0}
          onPress={() => setIndex(index - 1)}
        >
          <Text style={styles.navButtonText}>Previous</Text>
        </Pressable>
        <Pressable
          style={[
            styles.navButton,
            index === availableChapters.length - 1 && styles.navButtonDisabled,
          ]}
          disabled={index === availableChapters.length - 1}
          onPress={() => setIndex(index + 1)}
        >
          <Text style={styles.navButtonText}>Next</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8fafc',
    padding: 12,
  },
  fallback: {
    flex: 1,
    backgroundColor: '#f8fafc',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  fallbackTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
  },
  fallbackText: {
    marginTop: 8,
    color: '#6b7280',
    textAlign: 'center',
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: '#111827',
  },
  counter: {
    marginTop: 4,
    color: '#6b7280',
    fontSize: 13,
  },
  readerCard: {
    flex: 1,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 12,
  },
  readerContent: {
    padding: 14,
    paddingBottom: 20,
  },
  paragraph: {
    color: '#1f2937',
    lineHeight: 24,
    marginBottom: 16,
    fontSize: 16,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  navButton: {
    flex: 0.48,
    borderRadius: 10,
    backgroundColor: '#ef4444',
    paddingVertical: 12,
    alignItems: 'center',
  },
  navButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  navButtonText: {
    color: '#ffffff',
    fontWeight: '700',
  },
});

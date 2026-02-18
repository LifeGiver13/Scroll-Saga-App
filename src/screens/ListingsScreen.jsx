import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { API_ENDPOINTS, buildApiUrl, buildImageUrl } from '../constants/api';

export default function ListingsScreen({ navigation }) {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchListings = useCallback(async (isRefreshing = false) => {
    if (isRefreshing) {
      setRefreshing(true);
    } else {
      setLoading(true);
    }

    try {
      setError('');

      const response = await fetch(buildApiUrl(API_ENDPOINTS.novels), {
        method: 'GET',
        credentials: 'include',
      });

      if (!response.ok) {
        throw new Error('Failed to fetch listings');
      }

      const data = await response.json();
      setListings(data);
    } catch (fetchError) {
      setError(fetchError.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchListings();
  }, [fetchListings]);

  const openNovel = novel => {
    navigation.getParent()?.navigate('NovelDetails', {
      novelId: novel.novel_id,
      novelTitle: novel.novel_title,
    });
  };

  const renderItem = ({ item }) => (
    <Pressable style={styles.card} onPress={() => openNovel(item)}>
      <Image
        source={{ uri: buildImageUrl(item.cover_image) }}
        style={styles.thumbnail}
      />
      <View style={styles.cardBody}>
        <Text style={styles.title} numberOfLines={2}>
          {item.novel_title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {item.author}
        </Text>
        <Text style={styles.description} numberOfLines={3}>
          {item.description}
        </Text>
        <Text style={styles.meta}>
          {item.genre} - {item.publish_date}
        </Text>
      </View>
    </Pressable>
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#ef4444" />
        <Text style={styles.loadingText}>Loading your feed...</Text>
      </SafeAreaView>
    );
  }

  if (error && listings.length === 0) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.errorTitle}>Could not load feed</Text>
        <Text style={styles.errorText}>{error}</Text>
        <Pressable style={styles.retryButton} onPress={() => fetchListings()}>
          <Text style={styles.retryText}>Retry</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <FlatList
        data={listings}
        keyExtractor={item => String(item.novel_id)}
        renderItem={renderItem}
        refreshing={refreshing}
        onRefresh={() => fetchListings(true)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Explore</Text>
            <Text style={styles.headerSubtitle}>
              Fresh chapters and trending stories.
            </Text>
            {error ? <Text style={styles.errorInline}>{error}</Text> : null}
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No novels are available yet.</Text>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f8fafc',
    paddingHorizontal: 20,
  },
  loadingText: {
    marginTop: 10,
    color: '#6b7280',
  },
  errorTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
  },
  errorText: {
    color: '#6b7280',
    textAlign: 'center',
  },
  retryButton: {
    marginTop: 14,
    backgroundColor: '#ef4444',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  retryText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingBottom: 20,
  },
  header: {
    paddingVertical: 12,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: '#111827',
  },
  headerSubtitle: {
    marginTop: 4,
    color: '#6b7280',
  },
  errorInline: {
    marginTop: 6,
    color: '#dc2626',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 24,
    color: '#6b7280',
  },
  card: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    marginBottom: 12,
    overflow: 'hidden',
  },
  thumbnail: {
    width: '100%',
    height: 210,
    backgroundColor: '#f3f4f6',
  },
  cardBody: {
    padding: 12,
  },
  title: {
    fontSize: 17,
    fontWeight: '700',
    color: '#111827',
  },
  author: {
    marginTop: 4,
    color: '#4b5563',
    fontWeight: '600',
  },
  description: {
    marginTop: 8,
    color: '#6b7280',
    lineHeight: 20,
  },
  meta: {
    marginTop: 10,
    color: '#9ca3af',
    fontSize: 12,
    fontWeight: '600',
  },
});

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';

export default function NovelDetailsScreen({ route, navigation }) {
  const { novelId, novelTitle } = route.params;

  const [novel, setNovel] = useState(null);
  const [chapters, setChapters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDetails();
  }, []);

  const fetchDetails = async () => {
    try {
      const res = await fetch(
        `https://lifegiver13.pythonanywhere.com/novel/${novelId}/${encodeURIComponent(
          novelTitle
        )}`,
        { headers: { Accept: 'application/json' } }
      );
      const data = await res.json();

      setNovel(data.novel);
      setChapters(data.chapters);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <ScrollView style={styles.container}>
      {/* Top Info */}
      <View style={styles.topSection}>
        <Image
          source={{
            uri: `https://lifegiver13.pythonanywhere.com/static/images/${novel.cover_image}`,
          }}
          style={styles.cover}
        />

        <View style={styles.info}>
          <Text style={styles.title}>{novel.novel_title}</Text>
          <Text style={styles.author}>By {novel.author}</Text>
          <Text style={styles.genre}>{novel.genre}</Text>
          <Text style={styles.theme}>{novel.theme}</Text>

          <View style={styles.readButtons}>
            <TouchableOpacity
              style={styles.readBtn}
              onPress={() =>
                navigation.navigate('Chapters', {
                  chapter: chapters[0],
                  chapters,
                })
              }
            >
              <Text style={styles.readBtnText}>Read First</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.readBtn}
              onPress={() =>
                navigation.navigate('Chapters', {
                  chapter: chapters[chapters.length - 1],
                  chapters,
                })
              }
            >
              <Text style={styles.readBtnText}>Read Last</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Description */}
      <Text style={styles.description}>{novel.description}</Text>

      {/* Chapter Links */}
      <Text style={styles.chapterTitle}>Chapters</Text>
      <View style={styles.chapterLinks}>
        {chapters.map((ch, index) => (
          <TouchableOpacity
            key={ch.chapter_id}
            style={styles.chapterLink}
            onPress={() =>
              navigation.navigate('Chapters', {
                chapter: ch,
                chapters,
              })
            }
          >
            <Text style={styles.chapterText}>
              {ch.chapter_number}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#f4e1c1',
  },
  topSection: {
    flexDirection: 'row',
    gap: 12,
  },
  cover: {
    width: 120,
    height: 180,
    borderRadius: 8,
  },
  info: {
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  author: {
    fontSize: 14,
    marginVertical: 4,
  },
  genre: {
    fontSize: 14,
    fontStyle: 'italic',
  },
  theme: {
    fontSize: 13,
  },
  readButtons: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  readBtn: {
    backgroundColor: '#3a2a1f',
    padding: 8,
    borderRadius: 6,
  },
  readBtnText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  description: {
    marginTop: 16,
    fontSize: 15,
    lineHeight: 22,
  },
  chapterTitle: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
  chapterLinks: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 10,
  },
  chapterLink: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e6d3a3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chapterText: {
    fontWeight: 'bold',
  },
});
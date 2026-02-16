import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Button } from 'react-native';

export default function ChaptersScreen({ route }) {
  const { chapter, chapters } = route.params;

  const [index, setIndex] = useState(
    chapters.findIndex(c => c.chapter_id === chapter.chapter_id)
  );

  const current = chapters[index];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{current.chapter_name}</Text>

      <ScrollView>
        <Text style={styles.content}>{current.content}</Text>
      </ScrollView>

      <View style={styles.nav}>
        <Button
          title="Previous"
          disabled={index === 0}
          onPress={() => setIndex(index - 1)}
        />
        <Button
          title="Next"
          disabled={index === chapters.length - 1}
          onPress={() => setIndex(index + 1)}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#f4e1c1',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  content: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 12,
    borderRadius: 8,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
  },
  nav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
});
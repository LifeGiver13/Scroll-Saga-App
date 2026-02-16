import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, ActivityIndicator, Image, ScrollView, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function ListingsScreen() {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');


  const navigation = useNavigation();
  // Fetch listings
  const fetchListings = async () => {
    try {
      const res = await fetch("https://lifegiver13.pythonanywhere.com/api/novels", {
        method: "GET",
        credentials: "include",
      });
      if (!res.ok) throw new Error('Failed to fetch listings');
      const data = await res.json();
      setListings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    fetchListings(); 
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Trending Novels</Text>

      {/* Display loading indicator while fetching */}
      {loading ? (
        <ActivityIndicator size="large" color="#3a2a1f" />
      ) : error ? (
        <Text style={styles.error}>{error}</Text>
      ) : listings.length === 0 ? (
        <Text>No listings found.</Text> 
      ) : (
        <View style={styles.listContainer}>
          {/* Display listings */}
          <ScrollView style={styles.list}>
            {listings.map((l, index) => (
              <View key={index} style={styles.listItem}>
                <View style={styles.listItemContent}>
                  {/* Display cover image using React Native Image component */}
                  <Image
                    style={styles.listImage}
                    source={{ uri: `https://lifegiver13.pythonanywhere.com/static/images/${l.cover_image}` }}
                    alt={l.novel_title}
                  />
                  <View style={styles.listItemText}>
                    <Text style={styles.novelTitle}>{l.novel_title}</Text>
                    <Text style={styles.authorText}>Author: {l.author}</Text>
                    <Text style={styles.descriptionText}>{l.description}</Text>
                    {/* Button for "Read Now!" */}
                    <Button
                      title="Read Now!"
                      color="#3a2a1f"
                      onPress={() =>
                       navigation.navigate('NovelDetails',{
                        novelId: l.novel_id,
                        novelTitle: l.novel_title
                       })
                      }
                    />
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        </View>
      )}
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
    marginTop: 15,
    textAlign: 'center',
    color: '#3a2a1f',
    fontFamily: 'Georgia', 
  },
  error: {
    color: 'red',
    textAlign: 'center',
    marginVertical: 4,
  },
  listContainer: {
    padding: 20,
    backgroundColor: '#fff',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#a88f5d',
    boxShadow: '0px 0px 6px rgba(0,0,0,0.1)',
  },
  list: {
    flexDirection: 'column',
    gap: 20,
  },
  listItem: {
    marginBottom: 20,
    padding: 10,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#a88f5d',
    backgroundColor: '#fff',
    boxShadow: '0px 0px 4px rgba(0,0,0,0.1)',
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  listImage: {
    width: 100,
    height: 150,
    borderRadius: 8,
  },
  listItemText: {
    flex: 1,
  },
  novelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3a2a1f',
    fontFamily: 'Georgia',
  },
  authorText: {
    fontSize: 14,
    color: '#6f4f2f',
    fontFamily: 'Georgia', 
  },
  descriptionText: {
    fontSize: 14,
    color: '#6f4f2f',
    fontFamily: 'Georgia', 
  },
});

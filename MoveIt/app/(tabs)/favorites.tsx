import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getFavorites, removeFavorite } from '@/api/restDB';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';


export default function Tab() {
  interface Favorite {
    _id: string;
    name: string;
    target: string;
    bodyPart: string;
    secondaryMuscles: string;
    equipment: string;
    instructions: string;
    gifUrl: string;
  }

  const navigation = useNavigation();

  const [favorites, setFavorites] = useState<Favorite[]>([]);

  const fetchFavorites = async () => {
    try {
      const favoriteData = await getFavorites();
      setFavorites(favoriteData);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    }
  };

  // fazer fetch dos favoritos sempre que a tab está em foco
  useFocusEffect(
    useCallback(() => {
      fetchFavorites();
    }, [])
  );

  const handleRemoveFavorite = async (index: number) => {
    const favoriteToRemove = favorites[index];
    if (!favoriteToRemove || !favoriteToRemove._id) {
      console.error('Invalid favorite:', favoriteToRemove);
      return;
    }
    try {
      await removeFavorite(favoriteToRemove._id);
      setFavorites((prevFavorites) => prevFavorites.filter((_, i) => i !== index));
      alert('Exercise removed from favorites!');
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  const handleFavoriteExercisePress = (exercise: Favorite) => {
    navigation.navigate('favoriteExerciseDetails', { exercise });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item._id}
        renderItem={({ item, index }) => (
          <TouchableOpacity onPress={() => handleFavoriteExercisePress(item)}>
            <View style={styles.item} key={item._id}>
              <Text style={styles.title}>{item.name}</Text>
              <Text>{item.bodyPart}</Text>
              <Text>{item.equipment}</Text>
              <Image source={{ uri: item.gifUrl }} style={styles.gif} />
              <Button title="Remove from Favorites" onPress={() => handleRemoveFavorite(index)} />
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#25292e',
  },
  item: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#f9c2ff',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
  text: {
    color: '#fff',
  },
  gif: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginVertical: 8,
  },
});
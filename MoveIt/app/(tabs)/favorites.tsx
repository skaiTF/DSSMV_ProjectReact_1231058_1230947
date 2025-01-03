import { useEffect, useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { getFavorites, removeFavorite } from '@/api/restDB';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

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
            <Image source={{ uri: item.gifUrl }} style={styles.gif} />
              <View style={styles.exerciseInfo}>
                <Text style={styles.title}>{item.name}</Text>
                <Text style={styles.text}>{item.bodyPart}</Text>
                <Text style={styles.text}>{item.equipment}</Text>
              </View>
              <TouchableOpacity
                style={styles.favoriteButton}
                onPress={() => handleRemoveFavorite(index)}
              >
                <FontAwesome name="star" size={30} color="#f4a5ae" />
              </TouchableOpacity>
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: 'white',
    borderRadius: 5,
  },
  gif: {
    width: 50,
    height: 50,
    marginRight: 8,
  },
  exerciseInfo: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  text: {
    fontSize: 14,
    color: '#000',
  },
  favoriteButton: {
    padding: 10,
    marginLeft: 8,
  },
});
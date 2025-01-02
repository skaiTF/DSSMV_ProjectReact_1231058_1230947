import { useEffect, useLayoutEffect, useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { getExercises } from '@/api/exerciseDB';
import { getFavorites, addFavorite, removeFavorite } from '@/api/restDB';

export default function Tab() {
  interface Exercise {
    id: string;
    name: string;
    target: string;
    bodyPart: string;
    secondaryMuscles: string;
    equipment: string;
    instructions: string;
    gifUrl: string;
  }
  interface Favorite extends Exercise {
    _id: string;
  }

  const navigation = useNavigation<any>();

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [favorites, setFavorites] = useState<Favorite[]>([]);

  useEffect(() => {
    /* GET 10 exercícios da API com getExercises(10) e guardá-los na variável exerciseData
    que é depois utilizada para atualizar o state do componente através do setExercises() e
    levar a uma nova renderização da lista já com os exercícios
    */ 
    async function fetchExercises() {
      try {
        const exerciseData = await getExercises(10);
        setExercises(exerciseData);
      } catch (error) {
        console.error('Failed to fetch exercises:', error);
      }
    }
    // depois de definida, a função fetchExercises é imediatamente invocada
    fetchExercises();
  }, []);

  const fetchFavorites = async () => {
    try {
      const favoriteData = await getFavorites();
      setFavorites(favoriteData);
    } catch (error) {
      console.error('Failed to fetch favorites:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchFavorites();
    }, [])
  );

  const handleAddFavorite = async (exercise: Exercise) => {
    try {
      await addFavorite(exercise);
      alert('Exercise added to favorites!');
      fetchFavorites();
    } catch (error) {
      console.error('Failed to add favorite:', error);
    }
  };

  const handleRemoveFavorite = async (exercise: Favorite) => {
    try {
      await removeFavorite(exercise._id);
      alert('Exercise removed from favorites!');
      fetchFavorites();
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  };

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('exerciseDetails', { exercise });
  };

  const isFavorite = (exerciseId: string) => {
    return favorites.some(favorite => favorite.id === exerciseId);
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.searchButton}>
          <TouchableOpacity onPress={() => navigation.navigate('search')}>
            <Ionicons name="search" size={24} color="darkgray" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation]);

  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const favorite = favorites.find(fav => fav.id === item.id);
          return (
            <TouchableOpacity onPress={() => handleExercisePress(item)}>
              <View style={styles.item}>
                <Text style={styles.title}>{item.name}</Text>
                <Text>{item.bodyPart}</Text>
                <Text>{item.equipment}</Text>
                <Image source={{ uri: item.gifUrl }} style={styles.gif} contentFit="contain" />
                {favorite ? (
                  <Button title="Remove from Favorites" onPress={() => handleRemoveFavorite(favorite)} />
                ) : (
                  <Button title="Add to Favorites" onPress={() => handleAddFavorite(item)} />
                )}
              </View>
            </TouchableOpacity>
          );
        }}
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
    marginVertical: 8,
  },
  searchButton: {
    marginRight: 14,
    marginLeft: 8,
  },
});
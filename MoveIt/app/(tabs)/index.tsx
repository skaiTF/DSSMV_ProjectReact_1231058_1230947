import { useEffect, useLayoutEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { View, Text, FlatList, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { getExercises } from '@/api/exerciseDB';
import { addFavorite } from '@/api/restDB';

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

  const navigation = useNavigation<any>();

  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [favorites, setFavorites] = useState<Exercise[]>([]);
  /* Usa-se o useEffect para que o pedido à API seja feito depois do componente ser renderizado
    A utilização do array vazio [] no fim do useEffect significa que a função dentro do useEffect
    só vai correr uma vez (quando a aplicação é aberta pela primeira vez e o componente é renderizado) 
  */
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

  const handleAddFavorite = async (exercise: Exercise) => {
    try {
      await addFavorite(exercise);
      alert('Exercise added to favorites!');
    } catch (error) {
      console.error('Failed to add favorite:', error);
    }
  };

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('exerciseDetails', { exercise });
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
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleExercisePress(item)}>
            <View style={styles.item}>
              <Text style={styles.title}>{item.name}</Text>
              <Text>{item.bodyPart}</Text>
              <Text>{item.equipment}</Text>
              <Image source={{ uri: item.gifUrl }} style={styles.gif} />
              <Button title="Add to Favorites" onPress={() => handleAddFavorite(item)} />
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
  searchButton: {
    marginRight: 14,
    marginLeft: 8,
  }
});

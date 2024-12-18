import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { getExercises } from '@/api/exerciseDB';
import { addFavorite } from '@/api/restDB';

export default function Tab() {
  const [exercises, setExercises] = useState([]);

  useEffect(() => {
    async function fetchExercises() {
      try {
        const exerciseData = await getExercises(10);
        setExercises(exerciseData);
      } catch (error) {
        console.error('Failed to fetch exercises:', error);
      }
    }

    fetchExercises();
  }, []);

  const handleAddFavorite = async (exercise) => {
    try {
      const favoriteExercise = {
        name: exercise.name,
        bodyPart: exercise.bodyPart,
        equipment: exercise.equipment,
      };
      await addFavorite(favoriteExercise);
      alert('Exercise added to favorites!');
    } catch (error) {
      console.error('Failed to add favorite:', error);
    }
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.name}</Text>
            <Text>{item.bodyPart}</Text>
            <Text>{item.equipment}</Text>
            <Button title="Add to Favorites" onPress={() => handleAddFavorite(item)} />
          </View>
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
});

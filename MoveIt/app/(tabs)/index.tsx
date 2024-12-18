import { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet, Button } from 'react-native';
import { getExercises } from '@/api/exerciseDB';
import { addFavorite } from '@/api/restDB';

export default function Tab() {
  // definir estrutura do objeto exercicio usando uma interface do typescript. impõe estrutura especifica para o objeto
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

  const [exercises, setExercises] = useState<Exercise[]>([]);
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

  const handleAddFavorite = async (exercise: { name: string; target: string; bodyPart: string; secondaryMuscles: string; equipment: string; instructions: string; gifUrl: string }) => {
    try {
      // criar objeto favoriteExercise para depois passar à função addFavorite() que adiciona a entrada à restDB
      const favoriteExercise = {
        name: exercise.name,
        target: exercise.target,
        bodyPart: exercise.bodyPart,
        secondaryMuscles: exercise.secondaryMuscles,
        equipment: exercise.equipment,
        instructions: exercise.instructions,
        gifUrl: exercise.gifUrl
      };
      await addFavorite(favoriteExercise);
      alert('Exercise added to favorites!');
    } catch (error) {
      console.error('Failed to add favorite:', error);
    }
  };

  return (
    // define cada entrada da lista de exercício e o botão para adicionar aos favoritos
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

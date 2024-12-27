import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Button, TextInput } from 'react-native';
import { getExercises } from '@/api/exerciseDB';
import { addTrainingPlan } from '@/api/restDB';

export default function CreatePlan() {
  const [exercises, setExercises] = useState([]);
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [planName, setPlanName] = useState('');
  const [restTime, setRestTime] = useState('');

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

  const handleSelectExercise = (exercise) => {
    setSelectedExercises([...selectedExercises, exercise]);
  };

  const handleCreatePlan = async () => {
    const newPlan = {
      id: Date.now().toString(),
      name: planName,
      exercises: selectedExercises,
      rest: restTime,
    };

    try {
      await addTrainingPlan(newPlan);
      alert('Training plan created successfully!');
    } catch (error) {
      console.error('Failed to create training plan:', error);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Plan Name"
        value={planName}
        onChangeText={setPlanName}
      />
      <TextInput
        style={styles.input}
        placeholder="Rest Time (in seconds)"
        value={restTime}
        onChangeText={setRestTime}
        keyboardType="numeric"
      />
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item.name}</Text>
            <Button title="Add to Plan" onPress={() => handleSelectExercise(item)} />
          </View>
        )}
      />
      <Button title="Create Plan" onPress={handleCreatePlan} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#25292e',
  },
  input: {
    backgroundColor: '#fff',
    padding: 8,
    marginVertical: 8,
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
});
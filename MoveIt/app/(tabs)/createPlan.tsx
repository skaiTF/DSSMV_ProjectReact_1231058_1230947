import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Button, TextInput } from 'react-native';
import Slider from '@react-native-community/slider';
import { getExercises } from '@/api/exerciseDB';
import { addTrainingPlan } from '@/api/restDB';

export default function CreatePlan() {
  const [exercises, setExercises] = useState([]);
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [planName, setPlanName] = useState('');
  const [restTime, setRestTime] = useState(0);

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
    const minutes = Math.floor(restTime / 60);
    const seconds = restTime % 60;
    const formattedRestTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    console.log('Formatted Rest Time:', formattedRestTime); // Debugging line

    const newPlan = {
      id: Date.now().toString(),
      name: planName,
      exercises: selectedExercises,
      rest: formattedRestTime, // Save rest time in m:ss format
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
      <Text style={styles.label}>Rest Time: {Math.floor(restTime / 60)}:{restTime % 60 < 10 ? '0' : ''}{restTime % 60}</Text>
      <Slider
        style={styles.slider}
        minimumValue={0}
        maximumValue={600} // 10 minutes max
        step={1}
        value={restTime}
        onValueChange={setRestTime}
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
  label: {
    color: '#fff',
    marginVertical: 8,
  },
  slider: {
    width: '100%',
    height: 40,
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
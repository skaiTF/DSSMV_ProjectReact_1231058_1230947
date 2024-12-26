import React, { useState, useCallback } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTrainingPlans } from '@/api/restDB';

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

  interface TrainingPlan {
    id: string;
    name: string;
    exercises: Exercise[];
    rest: string;
  }

  const [trainingPlans, setTrainingPlans] = useState<TrainingPlan[]>([]);

  const fetchTrainingPlans = async () => {
    try {
      const trainingPlanData = await getTrainingPlans();
      setTrainingPlans(trainingPlanData);
    } catch (error) {
      console.error('Failed to fetch training plans:', error);
    }
  }

  const formatRestTime = (rest: string) => {
    const date = new Date(rest);
    const minutes = String(date.getUTCMinutes()).padStart(2, '0');
    const seconds = String(date.getUTCSeconds()).padStart(2, '0');
    return `${minutes}:${seconds}`;
  }

  useFocusEffect(
    useCallback(() => {
      fetchTrainingPlans();
    }, [])
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={trainingPlans}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.trainingPlanContainer}>
            <Text style={styles.trainingPlanName}>{item.name}</Text>
            <Text>Rest: {item.rest}</Text>
            <Text>Exercises: {JSON.stringify(item.exercises, null, 2)}</Text>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => alert('Adicionar plano de treino!')}>
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#25292e',
  },
  text: {
    color: '#fff',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: '#f9c2ff',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  trainingPlanContainer: {
    padding: 16,
    marginVertical: 8,
    backgroundColor: '#f9c2ff',
  },
  trainingPlanName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#fff',
  },
});
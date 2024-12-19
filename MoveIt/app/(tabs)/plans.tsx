import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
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
    userId: string;
    name: string;
    exercises: Exercise[];
  }

  const [trainingPlans, setTrainingPlans] = useState<TrainingPlan[]>([]);

  useEffect(() => {
    async function fetchTrainingPlans() {
      try {
        const trainingPlanData = await getTrainingPlans();
        setTrainingPlans(trainingPlanData);
      } catch (error) {
        console.error('Failed to fetch training plans:', error);
      }
    }
    fetchTrainingPlans();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Tab [Plans]</Text>
      <TouchableOpacity style={styles.fab} onPress={() => alert('Adicionar plano de treino!')}
      >
        <Ionicons name="add" size={30} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#25292e',
  },
  text: {
    color: '#fff',
  },
  fab: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    backgroundColor: 'orange',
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
});
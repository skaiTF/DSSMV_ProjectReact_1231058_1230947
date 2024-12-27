// MoveIt/app/(tabs)/plans.tsx
import React, { useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getTrainingPlans } from '@/api/restDB';

export default function Tab() {
  const navigation = useNavigation();
  const [trainingPlans, setTrainingPlans] = useState([]);

  const fetchTrainingPlans = async () => {
    try {
      const trainingPlanData = await getTrainingPlans();
      setTrainingPlans(trainingPlanData);
    } catch (error) {
      console.error('Failed to fetch training plans:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      fetchTrainingPlans();
    }, [])
  );

  const handlePlanPress = (plan) => {
    navigation.navigate('planDetails', { plan });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={trainingPlans}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handlePlanPress(item)}>
            <View style={styles.trainingPlanContainer}>
              <Text style={styles.trainingPlanName}>{item.name}</Text>
              <Text>Rest: {item.rest}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('createPlan')}>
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
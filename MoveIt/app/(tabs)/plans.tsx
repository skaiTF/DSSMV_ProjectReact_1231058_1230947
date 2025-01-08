// MoveIt/app/(tabs)/plans.tsx
import React, { useState, useCallback } from 'react';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { View, Text, StyleSheet, TouchableOpacity, FlatList, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { getTrainingPlans, deleteTrainingPlan } from '@/api/restDB';

export default function Tab() {
  const navigation = useNavigation();
  const [trainingPlans, setTrainingPlans] = useState([]);

  const fetchTrainingPlans = async () => {
    try {
      const trainingPlanData = await getTrainingPlans();
      const sortedPlans = trainingPlanData.sort((a, b) => a.name.localeCompare(b.name));
      setTrainingPlans(sortedPlans);
    } catch (error) {
      console.error('Failed to fetch training plans:', error);
    }
  };

  const handleDeletePlan = async (planId) => {
    if (!planId || planId.length !== 24) {
      Alert.alert('Error', 'Invalid plan ID.');
      return;
    }

    Alert.alert('Confirm Deletion', 'Are you sure you want to delete this training plan?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteTrainingPlan(planId);
              setTrainingPlans((prevPlans) => prevPlans.filter((plan) => plan._id !== planId));
              Alert.alert('Success', 'Training plan deleted successfully!');
            } catch (error) {
              console.error('Failed to delete training plan:', error);
              Alert.alert('Error', 'Failed to delete training plan.');
            }
          },
        },
      ],
      { cancelable: true}
    );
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
        keyExtractor={(item) => item._id}
        renderItem={({ item }) => (
          <View style={styles.trainingPlanContainer}>
            <TouchableOpacity onPress={() => handlePlanPress(item)} style={styles.planInfo}>
              <Text style={styles.trainingPlanName}>{item.name}</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => handleDeletePlan(item._id)} style={styles.deleteIcon}>
              <FontAwesome name="trash-o" size={30} color="#25292e" />
            </TouchableOpacity>
          </View>
        )}
      />
      <TouchableOpacity style={styles.fab} onPress={() => navigation.navigate('createPlan')}>
        <Ionicons name="add" size={30} color="#fff" />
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
    backgroundColor: '#f4a5ae',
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 5,
    marginVertical: 8,
    backgroundColor: '#fff',
  },
  planInfo: {
    flex: 1,
  },
  trainingPlanName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#25292e',
  },
  deleteIcon: {
    marginLeft: 16,
    marginRight: 11,
  },
});
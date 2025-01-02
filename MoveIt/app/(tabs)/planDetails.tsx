// MoveIt/app/(tabs)/planDetails.tsx
import React, { useLayoutEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

export default function PlanDetails() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { plan } = route.params;

  // Convert rest time from m:ss format to seconds
  const [minutes, seconds] = plan.rest.split(':').map(Number);
  const restTimeInSeconds = minutes * 60 + seconds;

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <View style={styles.backButton}>
          <TouchableOpacity onPress={() => navigation.navigate('plans')}>
            <Ionicons name="arrow-back" size={24} color="darkgray" />
          </TouchableOpacity>
        </View>
      ),
      title: 'Plan Details',
    });
}, [navigation]);

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('planExerciseDetails', { exercise, plan });
  };

  const handleStartPlan = () => {
    navigation.navigate('planStart', { plan, planName: plan.name });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{plan.name}</Text>
      <Text style={styles.restTime}>Rest Time: {restTimeInSeconds} seconds</Text>
      <FlatList
        data={plan.exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleExercisePress(item)}>
            <View style={styles.item}>
              <Text style={styles.exerciseTitle}>{item.name}</Text>
              <Text>{item.bodyPart}</Text>
              <Text>{item.equipment}</Text>
              <Image source={{ uri: item.gifUrl }} style={styles.gif} />
            </View>
          </TouchableOpacity>
        )}
      />
      <Text></Text>
      <Button title="Start Plan" onPress={handleStartPlan} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#25292e',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  restTime: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 16,
  },
  item: {
    padding: 16,
    marginVertical: 8,
    borderRadius: 5,
    backgroundColor: 'white',
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
  },
  gif: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginVertical: 8,
  },
  backButton: {
    marginLeft: 14,
    marginRight: 8,
  },
});
import React, { useLayoutEffect } from 'react';
import { useNavigation, useRoute } from '@react-navigation/native';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Button, Touchable } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function PlanDetails() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { plan } = route.params;

  // Convert rest time from m:ss format to seconds
  const [minutes, seconds] = plan.rest.split(':').map(Number);
  const restTimeInSeconds = minutes * 60 + seconds;

  const handleExercisePress = (exercise: Exercise) => {
    navigation.navigate('planExerciseDetails', { exercise, plan });
  };

  const handleStartPlan = () => {
    navigation.navigate('planStart', { plan, planName: plan.name });
  };

  const handleEditPlan = () => {
    navigation.navigate('planEdit', { plan });
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <View style={styles.backButton}>
          <TouchableOpacity onPress={() => navigation.navigate('plans')}>
            <Ionicons name="arrow-back" size={24} color="darkgray" />
          </TouchableOpacity>
        </View>
      ),
      headerRight: () => (
        <View style={styles.headerRightButtons}>
          <TouchableOpacity onPress={handleEditPlan} style={styles.editButton}>
            <FontAwesome name="pencil-square-o" size={24} color="#f4a5ae" />
          </TouchableOpacity>
          <TouchableOpacity onPress={handleStartPlan} style={styles.playButton}>
            <Ionicons name="play" size={24} color="#f4a5ae" /> 
          </TouchableOpacity>
        </View>
      ),
      title: 'Plan Details',
    });
}, [navigation]);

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
              <Image source={{ uri: item.gifUrl }} style={styles.gif} />
              <View style={styles.exerciseInfo}>
                <Text style={styles.exerciseTitle}>{item.name}</Text>
                <Text style={styles.text}>{item.bodyPart}</Text>
                <Text style={styles.text}>{item.equipment}</Text>
              </View>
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
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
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
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    marginVertical: 5,
    backgroundColor: '#fff',
    borderRadius: 5,
  },
  gif: {
    width: 50,
    height: 50,
    marginRight: 8,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  text: {
    fontSize: 14,
    color: '#000',
  },
  backButton: {
    marginLeft: 14,
    marginRight: 8,
  },
  headerRightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    marginRight: 13,
    marginLeft: 8,
  },
  editButton: {
    marginRight: 6.5,
    marginLeft: 8,
  },
});
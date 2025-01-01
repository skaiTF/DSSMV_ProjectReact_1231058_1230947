// MoveIt/app/(tabs)/planStart.tsx
import React, { useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation, useFocusEffect } from '@react-navigation/native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

export default function PlanStart() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { plan, planName } = route.params;
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);

  const currentExercise = plan.exercises[currentExerciseIndex];
  const nextExercise = plan.exercises[currentExerciseIndex + 1];

  useEffect(() => {
    if (isResting && restTime > 0) {
      const timer = setInterval(() => {
        setRestTime((prevTime) => prevTime - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else if (isResting && restTime === 0) {
      setIsResting(false);
      setCurrentExerciseIndex((prevIndex) => prevIndex + 1);
    }
  }, [isResting, restTime]);

  const handleCompleteExercise = () => {
    if (currentExerciseIndex < plan.exercises.length - 1) {
      const [minutes, seconds] = plan.rest.split(':').map(Number);
      setRestTime(minutes * 60 + seconds);
      setIsResting(true);
    } else {
      navigation.navigate('planDetails', { plan });
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <View style={styles.backButton}>
          <TouchableOpacity onPress={() => navigation.navigate('planDetails', { plan })}>
            <Ionicons name="arrow-back" size={24} color="darkgray" />
          </TouchableOpacity>
        </View>
      ),
      title: planName,
    });
  }, [navigation, planName]);

  useFocusEffect(
    useCallback(() => {
      setCurrentExerciseIndex(0);
      setIsResting(false);
      setRestTime(0);
    }, [])
  );

  return (
    <View style={styles.container}>
      {!isResting ? (
        <>
          <Text style={styles.title}>{currentExercise.name}</Text>
          <Image source={{ uri: currentExercise.gifUrl }} style={styles.gif} />
          <Text style={styles.text}>{currentExercise.equipment}</Text>
          <Button title="Complete Exercise" onPress={handleCompleteExercise} />
          {nextExercise && (
              <Text style={styles.nextExercise}>Next: {nextExercise.name}</Text>
            )}
        </>
      ) : (
        <Text style={styles.restTime}>Rest Time: {restTime} seconds</Text>
        
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#25292e',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  gif: {
    width: '100%',
    height: 200,
    resizeMode: 'contain',
    marginVertical: 8,
  },
  text: {
    fontSize: 18,
    color: '#fff',
    marginBottom: 16,
  },
  restTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  nextExercise: {
    fontSize: 18,
    color: '#f9c2ff',
    marginTop: 16,
  },
  backButton: {
    marginLeft: 14,
    marginRight: 8,
  },
});
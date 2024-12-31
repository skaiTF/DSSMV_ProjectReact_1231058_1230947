// MoveIt/app/(tabs)/startPlan.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Image } from 'expo-image';

export default function StartPlan() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { plan } = route.params;
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTime, setRestTime] = useState(0);

  const currentExercise = plan.exercises[currentExerciseIndex];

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

  return (
    <View style={styles.container}>
      {!isResting ? (
        <>
          <Text style={styles.title}>{currentExercise.name}</Text>
          <Image source={{ uri: currentExercise.gifUrl }} style={styles.gif} />
          <Text style={styles.text}>{currentExercise.equipment}</Text>
          <Button title="Complete Exercise" onPress={handleCompleteExercise} />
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
});
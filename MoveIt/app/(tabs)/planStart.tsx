import React, { useState, useEffect, useLayoutEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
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
  const [isPaused, setIsPaused] = useState(false);
  const [isStopped, setIsStopped] = useState(false);
  const [showRestTime, setShowRestTime] = useState(false);

  const currentExercise = plan.exercises[currentExerciseIndex];
  const nextExercise = plan.exercises[currentExerciseIndex + 1];

  useEffect(() => {
    const [minutes, seconds] = plan.rest.split(':').map(Number);
    setRestTime(minutes * 60 + seconds);
  }, [plan.rest]);

  useEffect(() => {
    if (isResting && restTime > 0 && !isPaused) {
      const timer = setInterval(() => {
        setRestTime((prevTime) => prevTime - 1);
      }, 1000);

      return () => clearInterval(timer);
    } else if (isResting && restTime === 0) {
      setIsResting(false);
      setCurrentExerciseIndex((prevIndex) => prevIndex + 1);
    }
  }, [isResting, restTime, isPaused]);

  const handleCompleteExercise = () => {
    if (currentExerciseIndex < plan.exercises.length - 1) {
      const [minutes, seconds] = plan.rest.split(':').map(Number);
      setRestTime(minutes * 60 + seconds);
      setIsResting(true);
      setShowRestTime(true);
    } else {
      navigation.navigate('planDetails', { plan });
    }
  };

  const handleFinishPlan = () => {
    navigation.navigate('plans');
  };

  const handlePausePlan = () => {
    setIsPaused(!isPaused);
  };

  const handleStopPlan = () => {
    setIsStopped(true);
    navigation.navigate('planDetails', { plan });
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: () => (
        <View style={styles.headerRightButtons}>
          {isResting && (
            <TouchableOpacity onPress={handlePausePlan} style={styles.pauseButton}>
              <Ionicons name={isPaused ? 'play' : 'pause'} size={24} color="#f4a5ae" />
            </TouchableOpacity>
          )}
          <TouchableOpacity onPress={handleStopPlan} style={styles.stopButton}>
            <Ionicons name="stop" size={24} color="#f4a5ae" />
          </TouchableOpacity>
        </View>
      ),
      title: planName,
    });
  }, [navigation, planName, isPaused, isResting]);

  useFocusEffect(
    useCallback(() => {
      setCurrentExerciseIndex(0);
      setIsResting(false);
      setIsPaused(false);
      const [minutes, seconds] = plan.rest.split(':').map(Number);
      setRestTime(minutes * 60 + seconds);
    }, [plan.rest])
  );

  return (
    <View style={styles.container}>
      {!isResting ? (
        <>
          <Text style={styles.title}>{currentExercise.name}</Text>
          <Image source={{ uri: currentExercise.gifUrl }} style={styles.gif} />
          <Text style={styles.text}>{currentExercise.equipment}</Text>
          {nextExercise ? (
            <>
              <TouchableOpacity
                style={styles.nextButton}
                onPress={handleCompleteExercise}
              >
                <Text style={styles.nextButtonText}>NEXT</Text>
                <Ionicons name="play-skip-forward" size={24} color="#f4a5ae" />
              </TouchableOpacity>
            </>
          ) : (
            <TouchableOpacity
              style={styles.nextButton}
              onPress={handleFinishPlan}
            >
              <Text style={styles.nextButtonText}>FINISH</Text>
              <Ionicons name="checkmark" size={24} color="#f4a5ae" />
            </TouchableOpacity>
          )}
        </>
      ) : (
        <>
        <View style={styles.restContainer}>
          <Text style={styles.rest}>REST</Text>
          <Text style={styles.restTime}>{restTime}s</Text>
          <Text style={styles.nextButtonText}>Next Exercise:</Text>
        </View>
        <View style={styles.nextExerciseItem}>
          <Image source={{ uri: nextExercise.gifUrl }} style={styles.nextExerciseGif} />
          <View style={styles.nextExerciseInfo}>
            <Text style={styles.nextExerciseName}>{nextExercise.name}</Text>
            <Text style={styles.nextExerciseText}>{nextExercise.bodyPart}</Text>
            <Text style={styles.nextExerciseText}>{nextExercise.equipment}</Text>
          </View>
        </View>
        </>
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
  nextExerciseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#f4a5ae',
    marginTop: 16,
  },
  nextExerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    backgroundColor: 'white',
    borderRadius: 5,
  },
  nextExerciseGif: {
    width: 50,
    height: 50,
    marginRight: 8,
  },
  nextExerciseInfo: {
    flex: 1,
  },
  nextExerciseName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  nextExerciseText: {
    fontSize: 14,
    color: '#000',
  },
  nextButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 40,
  },
  nextButtonText: {
    fontSize: 18,
    color: '#f4a5ae',
    marginRight: 8,
    fontWeight: 'bold',
  },
  headerRightButtons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  pauseButton: {
    marginRight: 4,
    marginLeft: 8,
  },
  stopButton: {
    marginRight: 14,
    marginLeft: 8,
  },
  restContainer: {
    alignItems: 'center',
    marginBottom: 16,
  },
  rest: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 50,
  },
  restTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 300,
  },
});
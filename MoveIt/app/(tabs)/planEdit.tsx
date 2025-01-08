import React, { useState, useEffect, useLayoutEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TextInput, TouchableOpacity, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Ionicons, Octicons } from '@expo/vector-icons';
import { getExercises } from '@/api/exerciseDB';
import { editTrainingPlan } from '@/api/restDB';

export default function EditPlan() {
  const route = useRoute();
  const navigation = useNavigation<any>();
  const { plan } = route.params;

  const [exercises, setExercises] = useState([]);
  const [selectedExercises, setSelectedExercises] = useState(plan.exercises);
  const [planName, setPlanName] = useState(plan.name);
  const [restTime, setRestTime] = useState(() => {
    const [minutes, seconds] = plan.rest.split(':').map(Number);
    return minutes * 60 + seconds;
  });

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

  useEffect(() => {
    setSelectedExercises(plan.exercises);
    setPlanName(plan.name);
    const [minutes, seconds] = plan.rest.split(':').map(Number);
    setRestTime(minutes * 60 + seconds);
  }, [plan]);

  const handleSelectExercise = (exercise) => {
    if (selectedExercises.some((e) => e.id === exercise.id)) {
      setSelectedExercises(selectedExercises.filter((e) => e.id !== exercise.id));
    } else {
      setSelectedExercises([...selectedExercises, exercise]);
    }
  };

  const handleEditPlan = async () => {
    const minutes = Math.floor(restTime / 60);
    const seconds = restTime % 60;
    const formattedRestTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;

    const updatedPlan = {
      name: planName,
      exercises: selectedExercises,
      rest: formattedRestTime,
    };

    try {
      console.log('Editing training plan:', updatedPlan);
      console.log('Plan ID:', plan._id);
      await editTrainingPlan(plan._id, updatedPlan);
      alert('Training plan updated successfully!');
      navigation.navigate('planDetails', { plan: { ...plan, ...updatedPlan } });
    } catch (error) {
      console.error('Failed to update training plan:', error);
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
      headerRight: () => (
        <View style={styles.saveButton}>
          <TouchableOpacity onPress={handleEditPlan}>
            <Octicons name="check" size={26} color="#f4a5ae" />
          </TouchableOpacity>
        </View>
      ),
      title: 'Edit Plan',
    });
  }, [navigation, handleEditPlan]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Plan Name"
        value={planName}
        onChangeText={setPlanName}
      />
      <Text style={styles.label}>Rest Time:</Text>
      <Picker
        selectedValue={restTime}
        style={styles.picker}
        onValueChange={(itemValue) => setRestTime(itemValue)}
      >
        {[...Array(11).keys()].map(i => (
          <Picker.Item key={i} label={`${i * 30} seconds`} value={i * 30} />
        ))}
      </Picker>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.exerciseItem}>
            <Image source={{ uri: item.gifUrl }} style={styles.exerciseGif} />
            <View style={styles.exerciseInfo}>
              <Text style={styles.exerciseName}>{item.name}</Text>
              <Text style={styles.exerciseEquipment}>{item.equipment}</Text>
            </View>
            <TouchableOpacity
              style={styles.checkbox}
              onPress={() => handleSelectExercise(item)}
            >
              {selectedExercises.some((e) => e.id === item.id) && (
                <View style={styles.checkboxSelected} />
              )}
            </TouchableOpacity>
          </View>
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
  input: {
    backgroundColor: '#fff',
    padding: 8,
    marginVertical: 8,
    borderRadius: 4,
  },
  label: {
    color: '#fff',
    marginVertical: 8,
    borderRadius: 5,
  },
  picker: {
    height: 50,
    width: '100%',
    color: '#25292e',
    backgroundColor: '#fff',
    marginBottom: 16,
    borderRadius: 5,
  },
  exerciseItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    marginVertical: 4,
    backgroundColor: 'white',
    borderRadius: 4,
  },
  exerciseGif: {
    width: 50,
    height: 50,
    marginRight: 8,
  },
  exerciseInfo: {
    flex: 1,
  },
  exerciseName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#000',
  },
  exerciseEquipment: {
    fontSize: 14,
    color: '#000',
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    marginRight: 12,
    borderColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    width: 16,
    height: 16,
    backgroundColor: '#f4a5ae',
  },
  backButton: {
    marginLeft: 14,
    marginRight: 8,
  },
  saveButton: {
    marginRight: 18,
    marginLeft: 8,
  }
});
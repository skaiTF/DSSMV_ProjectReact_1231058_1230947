import React, { useState, useEffect, useLayoutEffect, forwardRef, useImperativeHandle } from 'react';
import { View, Text, StyleSheet, FlatList, Button, TextInput, TouchableOpacity, Image } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { useNavigation } from '@react-navigation/native';
import { Ionicons, Octicons } from '@expo/vector-icons';
import { getExercises } from '@/api/exerciseDB';
import { addTrainingPlan } from '@/api/restDB';

const CreatePlan = forwardRef((props, ref) => {
  const [exercises, setExercises] = useState([]);
  const [selectedExercises, setSelectedExercises] = useState([]);
  const [planName, setPlanName] = useState('');
  const [restTime, setRestTime] = useState(30);
  const navigation = useNavigation<any>();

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

  const handleSelectExercise = (exercise) => {
    if (selectedExercises.some((e) => e.id === exercise.id)) {
      setSelectedExercises(selectedExercises.filter((e) => e.id !== exercise.id));
    } else {
      setSelectedExercises([...selectedExercises, exercise]);
    }
  };

  const handleCreatePlan = async () => {
    if (!planName.trim()) {
      alert('Please enter a plan name.');
      return;
    }
  
    if (selectedExercises.length === 0) {
      alert('Please select at least one exercise.');
      return;
    }
  
    const minutes = Math.floor(restTime / 60);
    const seconds = restTime % 60;
    const formattedRestTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  
    const newPlan = {
      id: Date.now().toString(),
      name: planName,
      exercises: selectedExercises,
      rest: formattedRestTime,
    };
  
    try {
      await addTrainingPlan(newPlan);
      alert('Training plan created successfully!');
      // Reset the form
      setPlanName('');
      setRestTime(30);
      setSelectedExercises([]);
      // Navigate back to the plans page
      navigation.navigate('plans');
    } catch (error) {
      console.error('Failed to create training plan:', error);
    }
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
        <View style={styles.createButton}>
          <TouchableOpacity onPress={handleCreatePlan} testID="create-plan-button">
            <Octicons name="check" size={26} color="#f4a5ae" />
          </TouchableOpacity>
        </View>
      ),
      title: 'Create Plan',
    });
  }, [navigation, planName, handleCreatePlan]);

  useImperativeHandle(ref, () => ({
    handleCreatePlan
  }));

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
});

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
  createButton: {
    marginRight: 18,
    marginLeft: 8,
  }
});

export default CreatePlan;
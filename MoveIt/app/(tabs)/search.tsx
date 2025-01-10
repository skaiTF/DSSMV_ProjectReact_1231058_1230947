import React, { useState, useLayoutEffect, useEffect, useCallback } from 'react';
import { View, StyleSheet, FlatList, TouchableOpacity, Text, Alert } from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { getExercises } from '@/api/exerciseDB';
import { addFavorite, getFavorites, removeFavorite } from '@/api/restDB';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Picker } from '@react-native-picker/picker';

export default function Search() {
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
      interface Favorite extends Exercise {
        _id: string;
      }

    const navigation = useNavigation<any>();

    const [exercises, setExercises] = useState([]);
    const [favorites, setFavorites] = useState([]);

    const [equipmentQuery, setEquipmentQuery] = useState('');
    const [targetQuery, setTargetQuery] = useState('');
    const [bodyPartQuery, setBodyPartQuery] = useState('');
    const [secondaryMusclesQuery, setSecondaryMusclesQuery] = useState('');
    
    const [results, setResults] = useState([]);

    useEffect(() => {
        async function fetchExercises() {
            try {
                const exerciseData = await getExercises();
                setExercises(exerciseData);
            } catch (error) {
                console.error('Failed to fetch exercises:', error);
            }
        }
        fetchExercises();
    }, []);

    const fetchFavorites = async () => {
        try {
            const favoriteData = await getFavorites();
            setFavorites(favoriteData);
        } catch (error) {
            console.error('Failed to fetch favorites:', error);
        }
    };

    useFocusEffect(
        useCallback(() => {
            fetchFavorites();
        }, [])
    );

    const handleAddFavorite = async (exercise: Exercise) => {
        try {
            await addFavorite(exercise);
            alert('Exercise added to favorites!');
            fetchFavorites();
        } catch (error) {
            console.error('Failed to add favorite:', error);
        }
    };

    const handleRemoveFavorite = async (exercise: Exercise) => {
        try {
            await removeFavorite(exercise._id);
            alert('Exercise removed from favorites!');
            fetchFavorites();
        } catch (error) {
            console.error('Failed to add favorite:', error);
        }
    };

    useEffect(() => {
        handleSearch();
    } , [equipmentQuery, targetQuery, bodyPartQuery, secondaryMusclesQuery]);

    const handleSearch = () => {
        const filteredData = exercises.filter((exercise) => {
            const secondaryMusclesString = Array.isArray(exercise.secondaryMuscles)
                ? exercise.secondaryMuscles.join(', ').toLowerCase()
                : (exercise.secondaryMuscles || '').toString().toLowerCase();

            return (exercise.equipment?.toLowerCase() || '').includes(equipmentQuery.toLowerCase()) &&
                (exercise.target?.toLowerCase() || '').includes(targetQuery.toLowerCase()) &&
                (exercise.bodyPart?.toLowerCase() || '').includes(bodyPartQuery.toLowerCase()) &&
                secondaryMusclesString.includes(secondaryMusclesQuery.toLowerCase());
        });
        setResults(filteredData);
    };

    const handleExercisePress = (exercise) => {
        navigation.navigate('searchExerciseDetails', { exercise });
    };

    // Voltar para a página anterior
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <TouchableOpacity onPress={() => navigation.navigate('index')}>
                    <Ionicons name="arrow-back" size={24} color="darkgray" style={styles.backButton} />
                </TouchableOpacity>
            ),
            title: 'Search',
        });
    }, [navigation]);

    useFocusEffect(
        useCallback(() => {
            setTargetQuery('');
            setBodyPartQuery('');
            setSecondaryMusclesQuery('');
            setEquipmentQuery('');
            setResults(exercises);
        }, [exercises])
    );

    // Criar opções únicas para pickers
    const uniqueTargets = Array.from(new Set(exercises.map(exercise => exercise.target)));
    const uniqueBodyParts = Array.from(new Set(exercises.map(exercise => exercise.bodyPart)));
    const uniqueSecondaryMuscles = Array.from(new Set(exercises.flatMap(exercise => exercise.secondaryMuscles || [])));
    const uniqueEquipments = Array.from(new Set(exercises.map(exercise => exercise.equipment)));

    return (
        <View style={styles.container}>
            <View style={styles.separator} />
            <Picker
                selectedValue={equipmentQuery}
                onValueChange={(itemValue) => setEquipmentQuery(itemValue)}
                style={styles.picker}
            >
                <Picker.Item label="Select Equipment" value="" />
                {uniqueEquipments.map((equipment, index) => (
                    <Picker.Item key={index} label={equipment} value={equipment} />
                ))}
            </Picker>
            <Picker
                selectedValue={targetQuery}
                onValueChange={(itemValue) => setTargetQuery(itemValue)}
                style={styles.picker}
            >
                <Picker.Item label="Select Target" value="" />
                {uniqueTargets.map((target, index) => (
                    <Picker.Item key={index} label={target} value={target} />
                ))}
            </Picker>
            <Picker
                selectedValue={bodyPartQuery}
                onValueChange={(itemValue) => setBodyPartQuery(itemValue)}
                style={styles.picker}
            >
                <Picker.Item label="Select Body Part" value="" />
                {uniqueBodyParts.map((bodyPart, index) => (
                    <Picker.Item key={index} label={bodyPart} value={bodyPart} />
                ))}
            </Picker>
            <Picker
                selectedValue={secondaryMusclesQuery}
                onValueChange={(itemValue) => setSecondaryMusclesQuery(itemValue)}
                style={styles.picker}
            >
                <Picker.Item label="Select Secondary Muscles" value="" />
                {uniqueSecondaryMuscles.map((muscle, index) => (
                    <Picker.Item key={index} label={muscle} value={muscle} />
                ))}
            </Picker>
            <View style={styles.separator} />
            <FlatList
                data={results}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const favorite = favorites.find(fav => fav.id === item.id);
                    return (
                        <TouchableOpacity onPress={() => handleExercisePress(item)}>
                            <View style={styles.item}>
                                <Image source={{ uri: item.gifUrl }} style={styles.gif} />
                                <View style={styles.exerciseInfo}>
                                    <Text style={styles.title}>{item.name}</Text>
                                    <Text style={styles.text}>{item.bodyPart}</Text>
                                    <Text style={styles.text}>{item.equipment}</Text>
                                </View>
                                {favorite ? (
                                    <TouchableOpacity
                                        style={styles.favoriteButton}
                                        onPress={() => handleRemoveFavorite(favorite)}
                                    >
                                        <FontAwesome name="star" size={30} color="#f4a5ae" />
                                    </TouchableOpacity>
                                ) : (
                                    <TouchableOpacity
                                        style={styles.favoriteButton}
                                        onPress={() => handleAddFavorite(item)}
                                    >
                                        <FontAwesome name="star-o" size={30} color="#25292e" />
                                    </TouchableOpacity>
                                )}
                            </View>
                        </TouchableOpacity>
                    );
                }}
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
    picker: {
        backgroundColor: '#fff',
        marginVertical: 5,
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 15,
        marginVertical: 5,
        backgroundColor: 'white',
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
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#000',
    },
    text: {
        fontSize: 14,
        color: '#000',
    },
    separator: {
        height: 1,
        backgroundColor: '#f4a5ae',
        marginVertical: 5,
    },
    backButton: {
        marginLeft: 14,
        marginRight: 8,
    },
    favoriteButton: {
        padding: 10,
        marginLeft: 8,
    },
});

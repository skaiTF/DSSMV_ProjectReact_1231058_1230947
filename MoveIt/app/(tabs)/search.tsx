import React, { useState, useLayoutEffect } from 'react';
import { View, TextInput, StyleSheet, FlatList, TouchableOpacity, Text, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { getExercises } from '@/api/exerciseDB';
import { addFavorite } from '@/api/restDB';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

export default function Search() {
    const navigation = useNavigation<any>();
    const [nameQuery, setNameQuery] = useState('');
    const [targetQuery, setTargetQuery] = useState('');
    const [bodyPartQuery, setBodyPartQuery] = useState('');
    const [secondaryMusclesQuery, setSecondaryMusclesQuery] = useState('');
    const [equipmentQuery, setEquipmentQuery] = useState('');
    const [results, setResults] = useState([]);

    const handleSearch = async () => {
        try {
            const exerciseData = await getExercises();
            const filteredData = exerciseData.filter((exercise) =>
                (exercise.name?.toLowerCase() || '').includes(nameQuery.toLowerCase()) &&
                (exercise.equipment?.toLowerCase() || '').includes(equipmentQuery.toLowerCase()) &&
                (exercise.target?.toLowerCase() || '').includes(targetQuery.toLowerCase()) &&
                (exercise.bodyPart?.toLowerCase() || '').includes(bodyPartQuery.toLowerCase()) &&
                (typeof exercise.secondaryMuscles === 'string' ? exercise.secondaryMuscles.toLowerCase() : '').includes(secondaryMusclesQuery.toLowerCase())
            );
            setResults(filteredData);
        } catch (error) {
            console.error('Failed to fetch exercises:', error);
        }
    };

    const handleExercisePress = (exercise) => {
        navigation.navigate('searchExerciseDetails', { exercise });
    };

    const handleAddFavorite = async (exercise) => {
        try {
            await addFavorite(exercise);
            alert('Exercise added to favorites!');
        } catch (error) {
            console.error('Failed to add favorite:', error);
        }
    }

    // Seta para voltar à página anterior
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View style={styles.backButton}>
                    <TouchableOpacity onPress={() => navigation.navigate('index')}>
                        <Ionicons name="arrow-back" size={24} color="darkgray" />
                    </TouchableOpacity>
                </View>
            ),
            title: 'Search',
        });
    }, [navigation]);

    return (
        <View style={styles.container}>
            <TextInput
                style={styles.searchBar}
                placeholder="Search by name"
                value={nameQuery}
                onChangeText={setNameQuery}
                onSubmitEditing={handleSearch}
            />
            <TextInput
                style={styles.searchBar}
                placeholder="Search by equipment"
                value={equipmentQuery}
                onChangeText={setEquipmentQuery}
                onSubmitEditing={handleSearch}
            />
            <TextInput
                style={styles.searchBar}
                placeholder="Search by target"
                value={targetQuery}
                onChangeText={setTargetQuery}
                onSubmitEditing={handleSearch}
            />
            <TextInput
                style={styles.searchBar}
                placeholder="Search by body part"
                value={bodyPartQuery}
                onChangeText={setBodyPartQuery}
                onSubmitEditing={handleSearch}
            />
            <TextInput
                style={styles.searchBar}
                placeholder="Search by secondary muscles"
                value={secondaryMusclesQuery}
                onChangeText={setSecondaryMusclesQuery}
                onSubmitEditing={handleSearch}
            />
            <Text style={styles.text}></Text>
            <FlatList
                data={results}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <TouchableOpacity onPress={() => handleExercisePress(item)}>
                        <View style={styles.item}>
                            <Text style={styles.title}>{item.name}</Text>
                            <Text>{item.bodyPart}</Text>
                            <Text>{item.equipment}</Text>
                            <Image source={{ uri: item.gifUrl }} style={styles.gif} />
                            <Button title="Add to Favorites" onPress={() => handleAddFavorite(item)} />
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
    searchBar: {
        backgroundColor: '#fff',
        padding: 8,
        marginVertical: 8,
        borderRadius: 4,
    },
    item: {
        padding: 16,
        marginVertical: 8,
        borderRadius: 4,
        backgroundColor: '#f9c2ff',
    },
    text: {
        height: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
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
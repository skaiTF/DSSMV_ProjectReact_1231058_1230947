import React, { useState, useLayoutEffect, useCallback } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect, useRoute, useNavigation } from '@react-navigation/native';
import { getFavorites, addFavorite, removeFavorite } from '@/api/restDB';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function ExerciseDetails() {
    interface Favorite {
        _id: string;
        name: string;
        target: string;
        bodyPart: string;
        secondaryMuscles: string;
        equipment: string;
        instructions: string;
        gifUrl: string;
    }
    interface Exercise {
        _id: string;
        name: string;
        target: string;
        bodyPart: string;
        secondaryMuscles: string;
        equipment: string;
        instructions: string;
        gifUrl: string;
    }

    const route = useRoute();
    const navigation = useNavigation<any>();
    const [favorites, setFavorites] = useState<Favorite[]>([]);
    const { exercise } = route.params;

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

    const isFavorite = (exerciseId: string) => {
        return favorites.some(favorite => favorite._id === exerciseId);
    };

    const handleFavorite = async (exercise: Exercise, index: number) => {
        if (!isFavorite(exercise._id)) {
            try {
                await addFavorite(exercise);
                alert('Exercise added to favorites!');
                fetchFavorites();
            } catch (error) {
                console.error('Failed to add favorite:', error);
            }
        } else {
            try {
                await removeFavorite(exercise._id);
                alert('Exercise removed from favorites!');
                fetchFavorites();
            } catch (error) {
                console.error('Failed to remove favorite:', error);
            }
        }
    };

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
            headerRight: () => (
                <View style={styles.favoriteButton}>
                    <TouchableOpacity onPress={() => handleFavorite(exercise, favorites.findIndex(fav => fav._id === exercise._id))}>
                        <FontAwesome
                        name={isFavorite(exercise._id) ? 'star-o' : 'star'}
                        size={24}
                        color={isFavorite(exercise._id) ? 'darkgray' : '#f4a5ae'} />
                    </TouchableOpacity>
                </View>
            ),
            title: 'Exercise Details',
        });
    }, [navigation, favorites, exercise]);

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <View style={styles.item}>
                <Text style={styles.title}>{exercise.name}</Text>
                <Image source={{ uri: exercise.gifUrl }} style={styles.gif} />
                <Text></Text>
                <Text style={styles.text}>Equipment: {exercise.equipment}</Text>
                <Text></Text>
                <Text style={styles.text}>{exercise.target}</Text>
                <Text style={styles.text}>{exercise.bodyPart}</Text>
                <Text style={styles.text}>{exercise.secondaryMuscles}</Text>
                <Text></Text>
                <Text style={styles.instructions}>Instructions: {exercise.instructions}</Text>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        padding: 16,
        backgroundColor: '#25292e',
    },
    item: {
        padding: 16,
        borderRadius: 5,
        marginVertical: 8,
        backgroundColor: '#fff',
    },
    gif: {
        width: '100%',
        height: 328,
        resizeMode: 'contain',
        marginVertical: 8,
    },
    title: {
        fontSize: 25,
        fontWeight: 'bold',
        color: '#25292e',
    },
    text: {
        color: '#25292e',
    },
    instructions: {
        color: '#25292e',
        fontSize: 16,
        textAlign: 'justify',
    },
    backButton: {
        marginLeft: 14,
        marginRight: 8,
    },
    favoriteButton: {
        marginRight: 18,
        marginLeft: 8,
    },
});
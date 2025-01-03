import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, Button, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { removeFavorite } from '@/api/restDB';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

export default function FavoriteExerciseDetails() {
    const route = useRoute();
    const navigation = useNavigation<any>();
    const { exercise } = route.params;

    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View style={styles.backButton}>
                    <TouchableOpacity onPress={() => navigation.navigate('favorites')}>
                        <Ionicons name="arrow-back" size={24} color="darkgray" />
                    </TouchableOpacity>
                </View>
            ),
            title: 'Exercise Details',
        });
    }, [navigation]);

    const handleRemoveFavorite = async () => {
        try {
          await removeFavorite(exercise._id);
          alert('Exercise removed from favorites!');
          navigation.navigate('favorites');
        } catch (error) {
          console.error('Failed to remove favorite:', error);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.item}>
                <Text style={styles.title}>{exercise.name}</Text>
                <Image source={{ uri: exercise.gifUrl }} style={styles.gif} />
                <Text style={styles.text}></Text>
                <Text style={styles.text}>{exercise.equipment}</Text>
                <Text style={styles.text}>{exercise.target}</Text>
                <Text style={styles.text}>{exercise.bodyPart}</Text>
                <Text style={styles.text}>{exercise.secondaryMuscles}</Text>
                <Text style={styles.text}></Text>
                <Text style={styles.text}>Instructions: {exercise.instructions}</Text>
                <Text style={styles.text}></Text>
                <Button title="Remove from Favorites" onPress={() => handleRemoveFavorite()} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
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
    backButton: {
        marginLeft: 14,
        marginRight: 8,
    }
});
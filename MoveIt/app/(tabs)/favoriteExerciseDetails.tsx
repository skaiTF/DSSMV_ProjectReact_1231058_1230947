import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { removeFavorite } from '@/api/restDB';
import { Image } from 'expo-image';

export default function FavoriteExerciseDetails() {
    const route = useRoute();
    const navigation = useNavigation<any>();
    const { exercise } = route.params;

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
                <Image source={{ uri: exercise.gifUrl }} style={styles.gif} />
                <Text style={styles.title}>{exercise.name}</Text>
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
        marginVertical: 8,
        backgroundColor: '#f9c2ff',
    },
    gif: {
        width: '100%',
        height: 200,
        resizeMode: 'contain',
        marginVertical: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
    },


    text: {
        color: '#fff',
    },
});
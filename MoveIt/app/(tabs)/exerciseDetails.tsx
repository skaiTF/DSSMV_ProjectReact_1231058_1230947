import React from 'react';
import { View, Text, StyleSheet, FlatList, Button } from 'react-native';
import { useRoute } from '@react-navigation/native';
import { Image } from 'expo-image';

export default function ExerciseDetails() {
    const route = useRoute();
    const { exercise } = route.params;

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
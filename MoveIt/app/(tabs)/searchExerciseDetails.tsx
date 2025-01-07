import React, { useLayoutEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

export default function SearchExerciseDetails() {
    const route = useRoute();
    const navigation = useNavigation<any>();
    const { exercise } = route.params;

    // Seta para voltar à página anterior
    useLayoutEffect(() => {
        navigation.setOptions({
            headerLeft: () => (
                <View style={styles.backButton}>
                    <TouchableOpacity onPress={() => navigation.navigate('search')}>
                        <Ionicons name="arrow-back" size={24} color="darkgray" />
                    </TouchableOpacity>
                </View>
            ),
            title: 'Exercise Details',
        });
    }, [navigation]);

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
    }
});
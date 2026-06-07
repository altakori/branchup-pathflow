import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { dummyData } from '../data/dummyData';

const HomeScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>홈 화면</Text>
            {dummyData.map((item) => (
                <View key={item.id} style={styles.card}>
                    <Text style={styles.cardTitle}>{item.title}</Text>
                    <Text>{item.description}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    card: {
        padding: 15,
        marginVertical: 10,
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
    },
});

export default HomeScreen;
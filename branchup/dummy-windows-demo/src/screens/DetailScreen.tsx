import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRoute } from '@react-navigation/native';
import dummyData from '../data/dummyData';

const DetailScreen = () => {
    const route = useRoute();
    const { itemId } = route.params;
    const item = dummyData.find(data => data.id === itemId);

    return (
        <View style={styles.container}>
            {item ? (
                <>
                    <Text style={styles.title}>{item.title}</Text>
                    <Text style={styles.description}>{item.description}</Text>
                </>
            ) : (
                <Text style={styles.error}>Item not found</Text>
            )}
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
    },
    description: {
        fontSize: 16,
        marginTop: 10,
    },
    error: {
        fontSize: 16,
        color: 'red',
    },
});

export default DetailScreen;
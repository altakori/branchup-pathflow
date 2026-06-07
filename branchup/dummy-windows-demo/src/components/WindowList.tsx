import React from 'react';
import { FlatList } from 'react-native';
import WindowCard from './WindowCard';
import { dummyData } from '../data/dummyData';

const WindowList = () => {
    const renderItem = ({ item }) => <WindowCard window={item} />;

    return (
        <FlatList
            data={dummyData.windows}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
        />
    );
};

export default WindowList;
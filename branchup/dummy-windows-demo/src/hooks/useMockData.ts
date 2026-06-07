import { useState, useEffect } from 'react';
import dummyData from '../data/dummyData';

const useMockData = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Simulating a data fetch with a timeout
                setTimeout(() => {
                    setData(dummyData);
                    setLoading(false);
                }, 1000);
            } catch (err) {
                setError(err);
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return { data, loading, error };
};

export default useMockData;
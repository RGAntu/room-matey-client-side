import React from 'react';
import { useLoaderData } from 'react-router';

const Home = () => {
    const addRoomMates = useLoaderData();
    console.log(addRoomMates)
    return (
        <div>
            home
        </div>
    );
};

export default Home;
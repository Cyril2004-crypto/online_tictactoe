import React from 'react';

const Home: React.FC = () => {
    return (
        <div className="home">
            <h1>Welcome to Online Tic Tac Toe</h1>
            <p>Join a game or create a new one!</p>
            <a href="/lobby">Go to Lobby</a>
        </div>
    );
};

export default Home;
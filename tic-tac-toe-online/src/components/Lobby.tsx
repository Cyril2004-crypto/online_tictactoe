import React, { useState } from 'react';
import { useHistory } from 'react-router-dom';
import { createGame, joinGame } from '../services/matchService';

const Lobby: React.FC = () => {
    const [gameId, setGameId] = useState('');
    const history = useHistory();

    const handleCreateGame = async () => {
        const newGameId = await createGame();
        history.push(`/game/${newGameId}`);
    };

    const handleJoinGame = async () => {
        if (gameId) {
            const exists = await joinGame(gameId);
            if (exists) {
                history.push(`/game/${gameId}`);
            } else {
                alert('Game not found. Please check the Game ID.');
            }
        }
    };

    return (
        <div className="lobby">
            <h1>Tic Tac Toe Lobby</h1>
            <button onClick={handleCreateGame}>Create Game</button>
            <div>
                <input
                    type="text"
                    placeholder="Enter Game ID"
                    value={gameId}
                    onChange={(e) => setGameId(e.target.value)}
                />
                <button onClick={handleJoinGame}>Join Game</button>
            </div>
        </div>
    );
};

export default Lobby;
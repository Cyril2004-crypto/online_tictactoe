import React from 'react';
import Board from '../components/Board';
import { useGame } from '../hooks/useGame';

const Game: React.FC = () => {
    const { gameState, handleSquareClick, resetGame } = useGame();

    return (
        <div className="game-container">
            <h1>Tic Tac Toe</h1>
            <Board squares={gameState.squares} onSquareClick={handleSquareClick} />
            <button onClick={resetGame}>Reset Game</button>
        </div>
    );
};

export default Game;
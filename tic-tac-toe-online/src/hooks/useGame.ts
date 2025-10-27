import { useState, useEffect } from 'react';
import { db } from '../firebase'; // Assuming db is exported from firebase/index.ts
import { createGame, joinGame, updateGame } from '../services/matchService'; // Importing functions from matchService

const useGame = (gameId) => {
    const [squares, setSquares] = useState(Array(9).fill(null));
    const [xIsNext, setXIsNext] = useState(true);
    const [winner, setWinner] = useState(null);
    
    useEffect(() => {
        const unsubscribe = db.collection('games').doc(gameId).onSnapshot((doc) => {
            if (doc.exists) {
                const data = doc.data();
                setSquares(data.squares);
                setXIsNext(data.xIsNext);
                setWinner(data.winner);
            }
        });

        return () => unsubscribe();
    }, [gameId]);

    const handleClick = (index) => {
        if (squares[index] || winner) return;

        const newSquares = squares.slice();
        newSquares[index] = xIsNext ? 'X' : 'O';
        setSquares(newSquares);
        setXIsNext(!xIsNext);

        const newWinner = calculateWinner(newSquares);
        setWinner(newWinner);
        updateGame(gameId, newSquares, !xIsNext, newWinner); // Update game in Firebase
    };

    const calculateWinner = (squares) => {
        const lines = [
            [0, 1, 2],
            [3, 4, 5],
            [6, 7, 8],
            [0, 3, 6],
            [1, 4, 7],
            [2, 5, 8],
            [0, 4, 8],
            [2, 4, 6],
        ];
        for (let i = 0; i < lines.length; i++) {
            const [a, b, c] = lines[i];
            if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
                return squares[a];
            }
        }
        return null;
    };

    return { squares, xIsNext, winner, handleClick };
};

export default useGame;
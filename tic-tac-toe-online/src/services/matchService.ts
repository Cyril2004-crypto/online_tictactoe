import { db } from '../firebase'; // Import the Firebase database reference
import { collection, addDoc, getDocs, updateDoc, doc } from 'firebase/firestore';

// Function to create a new game match
export const createMatch = async (matchData) => {
    try {
        const docRef = await addDoc(collection(db, 'matches'), matchData);
        return docRef.id; // Return the ID of the created match
    } catch (error) {
        console.error('Error creating match: ', error);
        throw new Error('Could not create match');
    }
};

// Function to join an existing game match
export const joinMatch = async (matchId, playerData) => {
    try {
        const matchRef = doc(db, 'matches', matchId);
        await updateDoc(matchRef, {
            players: playerData
        });
    } catch (error) {
        console.error('Error joining match: ', error);
        throw new Error('Could not join match');
    }
};

// Function to get all matches
export const getMatches = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, 'matches'));
        const matches = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return matches; // Return an array of matches
    } catch (error) {
        console.error('Error getting matches: ', error);
        throw new Error('Could not retrieve matches');
    }
};

// Function to update the game state
export const updateGameState = async (matchId, gameState) => {
    try {
        const matchRef = doc(db, 'matches', matchId);
        await updateDoc(matchRef, {
            gameState: gameState
        });
    } catch (error) {
        console.error('Error updating game state: ', error);
        throw new Error('Could not update game state');
    }
};
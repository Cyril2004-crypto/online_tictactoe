export type Player = 'X' | 'O' | null;

export interface GameState {
    board: Player[][];
    currentPlayer: Player;
    winner: Player;
    isGameOver: boolean;
}

export interface PlayerInfo {
    id: string;
    name: string;
}

export interface GameRoom {
    id: string;
    players: PlayerInfo[];
    state: GameState;
}
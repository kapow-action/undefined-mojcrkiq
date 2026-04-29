export enum GamePhase {
    PLAYING,
    WON,
    LOST,
}

export interface GameState {
    phase: GamePhase;
}

export const gameState: GameState = {
    phase: GamePhase.PLAYING,
};

export function resetGame() {
    // This will be expanded later to reset player, enemies, score etc.
    gameState.phase = GamePhase.PLAYING;
}

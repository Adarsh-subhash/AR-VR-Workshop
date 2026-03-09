/**
 * GameState.js
 * Manages the game's state.
 */
export class GameState {
    constructor() {
        this.currentState = 'MAIN_MENU';
    }

    setState(newState) {
        this.currentState = newState;
    }

    update() {
        // Handle state updates
    }
}
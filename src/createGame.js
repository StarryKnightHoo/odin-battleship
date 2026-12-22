import { Player } from "./player.js"

export function createGame() {
    const playerOne = new Player("real", "Player 1");
    const playerTwo = new Player("computer", "Computer");

    while (true) {
        playerOne.takeTurn();
        if (playerTwo.gameboard.checkGame()) {
            break;
        }
        playerTwo.takeTurn();
        if (playerOne.gameboard.checkGame()) {
            break;
        }
    }

    if (playerOne.gameboard.checkGame()) {
        console.log(`${playerTwo.name} wins!`);
    } else if (playerTwo.gameboard.checkGame()) {
        console.log(`${playerOne.name} wins!`);
    }
}
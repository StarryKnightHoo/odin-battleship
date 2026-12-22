import { Player } from "./player.js"

export function createGame() {
    const playerOne = new Player("real", "Player 1");
    const playerTwo = new Player("computer", "Computer");

    playerOne.gameboard.generateRandomLayout();
    playerTwo.gameboard.generateRandomLayout();

    while (true) {
        playerOne.takeTurn(playerOne.type, playerTwo.gameboard.hitTiles);
        if (playerTwo.gameboard.checkGame()) {
            break;
        }
        playerTwo.takeTurn(playerTwo.type, playerOne.gameboard.hitTiles);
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
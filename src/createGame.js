import { Player } from "./player.js"
import { Gameboard } from "./gameboard.js";

export function createGame() {
    const playerOne = new Player("real");
    const playerTwo = new Player("computer");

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
        console.log("Player Two Wins!");
    } else if (playerTwo.gameboard.checkGame()) {
        console.log("Player One Wins!");
    }
}
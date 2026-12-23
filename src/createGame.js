import { displayShips } from "./displayShips.js";
import { Player } from "./player.js";
import { moveShipLogic } from "./moveShipLogic.js";

export function createGame() {
    const playerOne = new Player("real", "Player 1");
    const playerTwo = new Player("computer", "Computer");

    playerOne.gameboard.generateRandomLayout();
    playerTwo.gameboard.generateRandomLayout();

    displayShips(playerOne.gameboard.shipTiles);
    moveShipLogic(playerOne.gameboard);

    // while (true) {
    //     playerOne.takeTurn(playerOne, playerTwo);
    //     if (playerTwo.gameboard.checkGame()) {
    //         break;
    //     }
    //     playerTwo.takeTurn(playerTwo, playerOne);
    //     if (playerOne.gameboard.checkGame()) {
    //         break;
    //     }
    // }

    if (playerOne.gameboard.checkGame()) {
        console.log(`${playerTwo.name} wins!`);
    } else if (playerTwo.gameboard.checkGame()) {
        console.log(`${playerOne.name} wins!`);
    }
    console.log("1: start");
}
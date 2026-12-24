import { displayShips } from "./displayShips.js";
import { Player } from "./player.js";
import { moveShipLogic } from "./moveShipLogic.js";
import { takeTurnLogic } from "./takeTurnLogic.js";

export function createGame() {
    const playerOne = new Player("real", "Player 1");
    const playerTwo = new Player("computer", "Computer");

    playerOne.gameboard.generateRandomLayout();
    playerTwo.gameboard.generateRandomLayout();

    displayShips(playerOne.gameboard.shipTiles);
    moveShipLogic(playerOne.gameboard, playerOne, playerTwo);
    takeTurnLogic(playerOne, playerTwo);
}
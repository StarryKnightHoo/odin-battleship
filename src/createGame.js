import { displayShips } from "./displayShips.js";
import { Player } from "./player.js";
import { moveShipLogic } from "./moveShipLogic.js";
import { takeTurnLogic } from "./takeTurnLogic.js";
import { selectShipLogic } from "./selectShipLogic.js";
import { createBoardDisplay } from "./displayBoard.js";

export function createGame() {
    let playerOne = new Player("real", "Player 1");
    let playerTwo = new Player("computer", "Computer");
    const resetButton = document.querySelector(".reset-button");

    playerOne.gameboard.generateRandomLayout();
    playerTwo.gameboard.generateRandomLayout();

    displayShips(playerOne.gameboard.shipTiles);
    moveShipLogic(playerOne.gameboard, playerOne, playerTwo);
    takeTurnLogic(playerOne, playerTwo);
    resetButton.addEventListener("click", () => {
        playerOne = null;
        playerTwo = null;
        playerOne = new Player("real", "Player 1")
        playerTwo = new Player("computer", "Computer")
        playerOne.gameboard.generateRandomLayout();
        playerTwo.gameboard.generateRandomLayout();
        createBoardDisplay();               // clear the old squares
        displayShips(playerOne.gameboard.shipTiles);  // draw the new positions
        selectShipLogic();
        takeTurnLogic(playerOne, playerTwo);          
        moveShipLogic(playerOne.gameboard, playerOne, playerTwo); 
    })
}
import { fromKey } from "./fromKey.js";

export function takeTurnLogic(playerOne, playerTwo) {
    let enemyBoard = document.querySelector(".enemy-gameboard");
    let enemyGrids = enemyBoard.querySelectorAll(".square");
    const resultsDiv = document.querySelector(".results");

    for (let grid of enemyGrids) {
        grid.addEventListener("click", () => {
            let coord = fromKey(grid.getAttribute("data-coords"));
            if (playerOne.gameboard.checkGame() || playerTwo.gameboard.checkGame()) {
                return;
            }
            playerOne.takeTurn(playerOne, playerTwo, coord);
            if (playerOne.gameboard.checkGame()) {
                resultsDiv.textContent = `${playerTwo.name} wins!`
            } else if (playerTwo.gameboard.checkGame()) {
                resultsDiv.textContent = `${playerOne.name} wins!`
            }
        })
    }
}
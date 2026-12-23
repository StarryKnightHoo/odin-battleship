import { displayShips } from "./displayShips.js";
import { getKeyByValue } from "./getKeyByValue.js";
import { createBoardDisplay } from "./displayBoard.js";
import { selectShipLogic } from "./selectShipLogic.js";
import { fromKey } from "./fromKey.js";

export function moveShipLogic(gameboard) {
    let grids = document.querySelectorAll(".square:not(.ship)");
    
    for (let grid of grids) {
        grid.addEventListener("click", () => {
            let selected = document.querySelector("#selected");
            if (selected === null) {
                return;
            } else {
                let coords = selected.getAttribute("data-coords");
                let newCoords = grid.getAttribute("data-coords");
                let shipID = getKeyByValue(gameboard.shipsAndTiles, coords);
                let ship;
                for (const ships of gameboard.ships) {
                    if (ships.id === shipID) {
                        ship = ships;
                    }
                }
                gameboard.moveShip(ship, fromKey(newCoords));
                let allSelected = document.querySelectorAll("#selected");
                allSelected
                .forEach(cell => cell.removeAttribute("id", "selected"));
                createBoardDisplay();               // clear the old squares
                displayShips(gameboard.shipTiles);  // draw the new positions
                selectShipLogic();                  // reattach ship clicks
                moveShipLogic(gameboard); 
            }
        })
    }
    
}
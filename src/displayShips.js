import { selectShipLogic } from "./selectShipLogic.js";

export function displayShips(ships) {
    let playerBoard = document.querySelector(".gameboard");
    let grids = playerBoard.querySelectorAll(".square");
    for (let grid of grids) {
        if (grid.classList.contains("ship")) {
            grid.classList.remove("ship");
        }
    }

    for (let ship of ships) {
        for (let grid of grids) {
            if (grid.getAttribute("data-coords") === ship) {
                grid.classList.add("ship");
            }
        }
    }
    selectShipLogic();

}
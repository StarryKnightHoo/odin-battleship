import { key } from "./key.js";

export function markTile(player, coord) {
    let convertedCoord = key(coord);
    if (player.type === "computer") {
        let enemyBoard = document.querySelector(".enemy-gameboard");
        let tiles = enemyBoard.querySelectorAll(".square");

        for (const tile of tiles) {
            if (tile.getAttribute("data-coords") === convertedCoord && player.gameboard.shipTiles.includes(convertedCoord)) {
                tile.classList.add("marked-ship")
                tile.textContent = "X";
            } else if (tile.getAttribute("data-coords") === convertedCoord) {
                tile.classList.add("marked");
                tile.textContent = "X";
            }
        }
    }

    if (player.type === "real") {
        let enemyBoard = document.querySelector(".gameboard");
        let tiles = enemyBoard.querySelectorAll(".square");

        for (const tile of tiles) {
            if (tile.getAttribute("data-coords") === convertedCoord && tile.classList.contains("ship")) {
                tile.classList.add("marked-ship")
                tile.textContent = "X";
            } else if (tile.getAttribute("data-coords") === convertedCoord) {
                tile.classList.add("marked");
                tile.textContent = "X";
            }
        }
    }
}
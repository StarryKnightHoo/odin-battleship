import { Gameboard } from "./gameboard.js";
import { getRandomCoords } from "./getRandomCoords.js";
import { markTile } from "./markTile.js";

export class Player {
    #type;
    constructor(type, name) {
        this.type = type;
        this.name = name;
        this.gameboard = new Gameboard();
    }

    get type() {
        return this.#type;
    }

    set type(value) {
        if (value !== "real" && value !== "computer") {
            throw new Error("Please input a valid type!");
        } else {
            this.#type = value;
        }
    }

    takeTurn(playerOne, playerTwo, coord) {
        let attack = playerTwo.gameboard.receiveAttack(coord)

        if (attack !== false) {
            markTile(playerTwo, coord);
        }

        if (attack !== false && playerTwo.gameboard.checkGame() === false) {
            while (true) {
                let choice = getRandomCoords();
                if (playerOne.gameboard.receiveAttack(choice) !== false) {
                    markTile(playerOne, choice);
                    break;
                }
            }
        }
    }
}
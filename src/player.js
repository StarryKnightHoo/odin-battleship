import { Gameboard } from "./gameboard.js";
import { getRandomCoords } from "./getRandomCoords.js";
import { fromKey } from "./fromKey.js";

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

    takeTurn(playerOne, playerTwo) {
        if (playerOne.#type === "real") {
            while (true) {
                let choice = fromKey(prompt("Choose a tile"));
                if (playerTwo.gameboard.receiveAttack(choice) !== false) {
                    break;
                }
            }
        }

        if (playerOne.#type === "computer") {
            while (true) {
                let choice = getRandomCoords();
                if (playerTwo.gameboard.receiveAttack(choice) !== false) {
                    break;
                }
            }
        }
    }
}
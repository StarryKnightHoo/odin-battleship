import { Gameboard } from "./gameboard.js";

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
        if (value !== "real" || value !== "computer") {
            throw new Error("Please input a valid type!");
        } else {
            this.#type = value;
        }
    }

    takeTurn() {

    }
}
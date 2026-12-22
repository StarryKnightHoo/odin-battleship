import { Gameboard } from "./gameboard.js";

export class Player {
    #type;
    constructor(type) {
        this.type = type;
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
}
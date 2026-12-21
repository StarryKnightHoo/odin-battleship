export class Ship {
    #length;

    constructor(length) {
        this.length = length;
        this.numberOfHits = 0;
        this.sunk = false;
        this.id = crypto.randomUUID();
    }

    get length() {
        return this.#length;
    }

    set length(value) {
        if (!Number.isInteger(value)) {
            throw new Error("Please input an integer for length!");
        } else if (value < 0 || value > 4) {
            throw new Error("Please input an integer between 1 and 4 for length!");
        } else {
            this.#length = value;
        }
    }

    hit() {
        this.numberOfHits++;
    }

    isSunk() {
        if (this.numberOfHits === this.#length) {
            this.sunk = true;
            return true;
        }
        return false;
    }
}
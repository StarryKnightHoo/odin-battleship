import { key } from "./key.js";

export class Gameboard {
    constructor() {
        this.adjacencyList = new Map();
        for (let i = 0; i <= 9; i++) {
            for (let j = 0; j <= 9; j++) {
                this.adjacencyList.set(key([i,j]), []);
                if (i === 0) {
                    if (j === 0) {
                        this.adjacencyList.get(key([i,j])).push([i + 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j + 1]);
                    } else if (j === 9) {
                        this.adjacencyList.get(key([i,j])).push([i + 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j - 1]);
                    } else {
                        this.adjacencyList.get(key([i,j])).push([i + 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j + 1]);
                        this.adjacencyList.get(key([i,j])).push([i, j - 1]);
                    }
                } else if (i === 9) {
                    if (j === 0) {
                        this.adjacencyList.get(key([i,j])).push([i - 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j + 1]);
                    } else if (j === 9) {
                        this.adjacencyList.get(key([i,j])).push([i - 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j - 1]);
                    } else {
                        this.adjacencyList.get(key([i,j])).push([i - 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j + 1]);
                        this.adjacencyList.get(key([i,j])).push([i, j - 1]);
                    }
                } else {
                    if (j === 0) {
                        this.adjacencyList.get(key([i,j])).push([i - 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j + 1]);
                        this.adjacencyList.get(key([i,j])).push([i + 1, j]);
                    } else if (j === 9) {
                        this.adjacencyList.get(key([i,j])).push([i - 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j - 1]);
                        this.adjacencyList.get(key([i,j])).push([i + 1, j]);
                    } else {
                        this.adjacencyList.get(key([i,j])).push([i - 1, j]);
                        this.adjacencyList.get(key([i,j])).push([i, j - 1]);
                        this.adjacencyList.get(key([i,j])).push([i, j + 1]);
                        this.adjacencyList.get(key([i,j])).push([i + 1, j]);
                    }
                }
            }
        }
        this.hitTiles = [];
        this.shipTiles = [];
    }

    placeShip() {}

    receiveAttack() {}

    checkGame() {
        if (this.hitTiles.length === 0 || this.shipTiles.length === 0) {
            return false;
        }

        return this.shipTiles.every(([x, y]) =>
            this.hitTiles.some(([hx, hy]) => hx === x && hy === y)
        );
    }
}
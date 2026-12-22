import { key } from "./key.js";
import { Ship } from "./ship.js";
import { getKeyByValue } from "./getKeyByValue.js";
import { getRandomCoords } from "./getRandomCoords.js";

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
        this.ships = [];
        this.shipsAndTiles = {};
    }

    placeShip(length, coords) {
        if (this.hitTiles.length === 0) {
        
            let start = [coords[0] - 1, coords[1] - 1];
            let end = [coords[0] + length, coords[1] + 1];

            if (coords[0] < 0 || coords[0] > 9 || coords[0] + length - 1 > 9 || coords[1] < 0 || coords[1] > 9) {
                return false;
            }

            for (let i = start[0]; i <= end[0]; i++) {
                for (let j = start[1]; j <= end[1]; j++) {
                    if (this.shipTiles.includes(key([i,j]))) {
                        return false;
                    }
                }
            }
        
            let ship = new Ship(length);
            this.ships.push(ship);
            let shipID = ship.id;
            this.shipsAndTiles[shipID] = [];
            for (let i = coords[0]; i < coords[0] + length; i++) {
                this.shipTiles.push(key([i,coords[1]]));
                this.shipsAndTiles[shipID].push(key([i,coords[1]]));
            }
            return ship;
        }
    }

    moveShip(ship, newCoords) {
    let oldTiles = this.shipsAndTiles[ship.id];

    this.shipTiles = this.shipTiles.filter(tile => !oldTiles.includes(tile));

    let newShip = this.placeShip(ship.length, newCoords);

    if (!newShip) {
        this.shipTiles.push(...oldTiles);
        return false;
    }

    this.ships.splice(this.ships.indexOf(newShip), 1);
    this.shipsAndTiles[ship.id] = this.shipsAndTiles[newShip.id];
    delete this.shipsAndTiles[newShip.id];
    return true;
}

    receiveAttack(coords) {
        if (this.hitTiles.includes(key(coords))) {
            return false;
        }
        this.hitTiles.push(key(coords));
        if (this.shipTiles.includes(key(coords))) {
            let shipID = getKeyByValue(this.shipsAndTiles, key(coords));
            let ship;
            for (const ships of this.ships) {
                if (ships.id === shipID) {
                    ship = ships;
                }
            }
            ship.hit();
            return true;
        }
        return true;
    }

    generateRandomLayout() {
        for (let i = 0; i < 4; i++) {
            while (true) {
                let coords = getRandomCoords();
                if (this.placeShip(1, coords) !== false) {
                    break;
                }
            }
        }

        for (let i = 0; i < 3; i++) {
            while (true) {
                let coords = getRandomCoords();
                if (this.placeShip(2, coords) !== false) {
                    break;
                }
            }
        }

        for (let i = 0; i < 2; i++) {
            while (true) {
                let coords = getRandomCoords();
                if (this.placeShip(3, coords) !== false) {
                    break;
                }
            }
        }

        for (let i = 0; i < 1; i++) {
            while (true) {
                let coords = getRandomCoords();
                if (this.placeShip(4, coords) !== false) {
                    break;
                }
            }
        }
    }

    checkGame() {
        if (this.hitTiles.length === 0 || this.shipTiles.length === 0) {
            return false;
        }

        return this.shipTiles.every(([x, y]) =>
            this.hitTiles.some(([hx, hy]) => hx === x && hy === y)
        );
    }
}
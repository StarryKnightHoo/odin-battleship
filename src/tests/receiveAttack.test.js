/* global test, expect */

import { Gameboard } from "../gameboard.js";
import { key } from "../key.js";
import { getKeyByValue } from "../getKeyByValue.js";

test("If tile is empty", () => {
    let gameBoard = new Gameboard()
    gameBoard.placeShip(1, [1,1]);
    let shipID = getKeyByValue(gameBoard.shipsAndTiles, key([1,1]));
    let ship;
    for (const ships of gameBoard.ships) {
        if (ships.id === shipID) {
            ship = ships;
        }
    }
    expect(gameBoard.receiveAttack([2,2])).toBe(false);
    expect(gameBoard.hitTiles.includes(key([2,2]))).toBe(true);
    expect(ship.isSunk()).toBe(false);

})

test("If tile has a ship", () => {
    let gameBoard = new Gameboard()
    gameBoard.placeShip(1, [1,1]);
    let shipID = getKeyByValue(gameBoard.shipsAndTiles, key([1,1]));
    let ship;
    for (const ships of gameBoard.ships) {
        if (ships.id === shipID) {
            ship = ships;
        }
    }
    expect(gameBoard.receiveAttack([1,1])).toBe(true);
    expect(gameBoard.hitTiles.includes(key([1,1]))).toBe(true);
    expect(ship.isSunk()).toBe(true);
})

test("If tile has already been attacked and is empty", () => {
    let gameBoard = new Gameboard()
    gameBoard.placeShip(1, [2,1]);
    let shipID = getKeyByValue(gameBoard.shipsAndTiles, key([2,1]));
    let ship;
    for (const ships of gameBoard.ships) {
        if (ships.id === shipID) {
            ship = ships;
        }
    }
    gameBoard.receiveAttack([1,1]);
    gameBoard.receiveAttack([1,1]);
    expect(gameBoard.receiveAttack([1,1])).toBe(false);
    expect(gameBoard.hitTiles.includes(key([1,1]))).toBe(true);
    expect(ship.isSunk()).toBe(false);
})

test("If tile has already been attacked and has a ship", () => {
    let gameBoard = new Gameboard()
    gameBoard.placeShip(1, [1,1]);
    let shipID = getKeyByValue(gameBoard.shipsAndTiles, key([1,1]));
    let ship;
    for (const ships of gameBoard.ships) {
        if (ships.id === shipID) {
            ship = ships;
        }
    }
    gameBoard.receiveAttack([1,1]);
    gameBoard.receiveAttack([1,1]);
    expect(gameBoard.receiveAttack([1,1])).toBe(false);
    expect(gameBoard.hitTiles.includes(key([1,1]))).toBe(true);
    expect(ship.isSunk()).toBe(true);
})


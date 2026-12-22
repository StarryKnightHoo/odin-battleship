/* global test, expect */

import { Gameboard } from "../gameboard.js";

test("Move to same position", () => {
    let gameBoard = new Gameboard();
    gameBoard.placeShip(4, [1,1]);
    gameBoard.moveShip(gameBoard.ships[0], [1,1]);
    expect(gameBoard.shipTiles).toEqual([`1,1`, `2,1`, `3,1`, `4,1`]);
    expect(gameBoard.ships.length).toBe(1);
})

test("Move to out of bound position", () => {
    let gameBoard = new Gameboard();
    gameBoard.placeShip(4, [1,1]);
    gameBoard.moveShip(gameBoard.ships[0], [12,1]);
    expect(gameBoard.shipTiles).toEqual([`1,1`, `2,1`, `3,1`, `4,1`]);
    expect(gameBoard.ships.length).toBe(1);
})

test("Move to overlap with other ship", () => {
    let gameBoard = new Gameboard();
    gameBoard.placeShip(4, [1,1]);
    gameBoard.placeShip(2, [2,5])
    gameBoard.moveShip(gameBoard.ships[0], [2,5]);
    expect(gameBoard.shipTiles).toEqual([`2,5`, `3,5`, `1,1`, `2,1`, `3,1`, `4,1`]);
    expect(gameBoard.ships.length).toBe(2);
})

test("Move to different position", () => {
    let gameBoard = new Gameboard();
    gameBoard.placeShip(4, [1,1]);
    gameBoard.moveShip(gameBoard.ships[0], [2,1]);
    expect(gameBoard.shipTiles).toEqual([`2,1`, `3,1`, `4,1`, `5,1`]);
    expect(gameBoard.ships.length).toBe(1);
})
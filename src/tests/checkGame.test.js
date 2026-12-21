/* global test, expect */

import { Gameboard } from "../gameboard";

test("Both shipTiles and hitTiles are empty", () => {
    let gameBoard = new Gameboard();
    expect(gameBoard.checkGame()).toBe(false);
}) 

test("shipTiles empty, hitTiles not empty", () => {
    let gameBoard = new Gameboard();
    gameBoard.hitTiles = [[0,0], [3,4], [6,1]];
    expect(gameBoard.checkGame()).toBe(false);
})

test("shipTiles not empty, hitTiles empty", () => {
    let gameBoard = new Gameboard();
    gameBoard.shipTiles = [[0,0], [3,4], [6,1]];
    expect(gameBoard.checkGame()).toBe(false);
})

test("No shipTiles in hitTiles", () => {
    let gameBoard = new Gameboard();
    gameBoard.shipTiles = [[0,0], [3,4], [6,1]];
    gameBoard.hitTiles = [[1,1], [8,4], [7,4], [9,4]];
    expect(gameBoard.checkGame()).toBe(false);
})

test("Some shipTiles in hitTiles", () => {
    let gameBoard = new Gameboard();
    gameBoard.shipTiles = [[1,1], [3,4], [6,1]];
    gameBoard.hitTiles = [[1,1], [8,4], [7,4], [9,4]];
    expect(gameBoard.checkGame()).toBe(false);
})

test("All shipTiles in hitTiles", () => {
    let gameBoard = new Gameboard();
    gameBoard.shipTiles = [[1,1], [8,4], [7,4], [9,4]];
    gameBoard.hitTiles = [[1,1], [8,4], [7,4], [9,4], [9,2]];
    expect(gameBoard.checkGame()).toBe(true);
})

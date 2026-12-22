/* global test, expect */

import { Gameboard } from "../gameboard.js";

test("Board is random", () => {
    let gameBoard = new Gameboard();
    let gameBoardTwo = new Gameboard();
    
    gameBoard.generateRandomLayout();
    gameBoardTwo.generateRandomLayout();

    expect(gameBoard.shipTiles.every((value, index) => value === gameBoardTwo.shipTiles[index])).toBe(false);
    expect(gameBoard.shipTiles.length).toBe(20);
    expect(gameBoardTwo.shipTiles.length).toBe(20);
})
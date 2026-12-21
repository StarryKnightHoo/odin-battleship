/* global test, expect */

import { Ship } from "../ship.js";

test("Ship is not hit", () => {
    let ship = new Ship(3);
    ship.isSunk()
    expect(ship.sunk).toBe(false);
})

test("Ship is hit but not sunk", () => {
    let shipTwo = new Ship(3);
    shipTwo.hit();
    shipTwo.hit();
    shipTwo.isSunk()
    expect(shipTwo.sunk).toBe(false);
})

test("Ship is sunk", () => {
    let shipThree = new Ship(3);
    shipThree.hit();
    shipThree.hit();
    shipThree.hit();
    shipThree.isSunk()
    expect(shipThree.sunk).toBe(true);
})
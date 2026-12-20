/* global test, expect */

import { Ship } from "../ship.js";

test("Ship is not hit", () => {
    let ship = new Ship(3);
    expect(ship.isSunk()).toBe(false);
})

test("Ship is hit but not sunk", () => {
    let shipTwo = new Ship(3);
    shipTwo.hit();
    shipTwo.hit();
    expect(shipTwo.isSunk()).toBe(false);
})

test("Ship is sunk", () => {
    let shipThree = new Ship(3);
    shipThree.hit();
    shipThree.hit();
    shipThree.hit();
    expect(shipThree.isSunk().toBe(true));
})
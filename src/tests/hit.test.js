/* global test, expect */

import { Ship } from "../ship.js";

test("Ship of any length", () => {
    let ship = new Ship(3);
    ship.hit();
    expect(ship.numberOfHits).toBe(1);
});

test("Ship of any length more than once", () => {
    let shipTwo = new Ship(2);
    shipTwo.hit();
    shipTwo.hit();
    expect(shipTwo.numberOfHits).toBe(2);
});
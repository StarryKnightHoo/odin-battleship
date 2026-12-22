import { getRandomNumber } from "./getRandomNumber.js";

export function getRandomCoords() {
    let xCoord = getRandomNumber(0, 9);
    let yCoord = getRandomNumber(0, 9);

    return [xCoord, yCoord];
}
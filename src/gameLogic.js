import { createModalLogic } from "./modalLogic.js";
import { selectShipLogic } from "./selectShipLogic.js";

export function createGameLogic() {
    createModalLogic();
    selectShipLogic();
}
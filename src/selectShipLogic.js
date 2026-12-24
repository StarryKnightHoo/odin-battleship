export function selectShipLogic() {
    let playerBoard = document.querySelector(".gameboard");
    let ships = playerBoard.querySelectorAll(".ship");

    for (let ship of ships) {

        ship.addEventListener("click", () => {
            if (document.querySelector(".marked, .marked-ship") !== null) return;
            playerBoard.querySelectorAll("#selected")
                .forEach(cell => cell.removeAttribute("id", "selected"));
            let current = ship
            if (current.previousElementSibling !== null && current.previousElementSibling.classList.contains("ship")) {
                while (current.previousElementSibling !== null && current.previousElementSibling.classList.contains("ship")) {
                    current = current.previousElementSibling;
                
                }
            }
            if (current.nextElementSibling !== null && current.nextElementSibling.classList.contains("ship")) {
                while (current.nextElementSibling !== null && current.nextElementSibling.classList.contains("ship")) {
                    current.setAttribute("id", "selected");
                    current = current.nextElementSibling;
                }
            }
            current.setAttribute("id", "selected");
        })
    }
}
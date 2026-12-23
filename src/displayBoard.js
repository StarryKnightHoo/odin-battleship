export function createBoardDisplay() {
    let grids = document.querySelectorAll(".grid");
    grids.forEach(grid => {
        grid.replaceChildren();
    })
    grids.forEach(grid => {
        for (let j = 9; j > -1; j--) {
            for (let i = 0; i < 10; i++) {
                let square = document.createElement("div");
                square.classList.add("square");
                square.setAttribute("data-coords", `${i},${j}`)
                grid.appendChild(square);
            }
        }
    })
}
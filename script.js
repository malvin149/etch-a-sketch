// VARIABLES AND CONSTANTS
const gridContainer = document.querySelector('#gridContainer');
const resetBtn = document.querySelector('#resetButton');
const MAX_GRID_SIZE = 100;
const INITIAL_GRID_SIZE = 16;

// HELPER FUNCTION
const clearGrid = () => {
    while (gridContainer.firstChild !== null) {
        gridContainer.firstChild.remove();
    }
}

// MAIN FUNCTION
const createGrid = (gridSize) => {
    clearGrid();
    const squareSize = gridContainer.clientWidth/ gridSize;
    let totalSquare = gridSize * gridSize;

    for (let i = 0; i < totalSquare; i++) {
        const gridSquare = document.createElement('div');
        gridSquare.classList.add('grid-square');
        gridSquare.style.width = `${squareSize}px`;
        gridSquare.style.height = `${squareSize}px`;
        gridSquare.dataset.hits = 0;

        gridSquare.addEventListener('mouseover', () => {
            // PROGRESSIVE DARKENING LOGIC
            let hits = Number(gridSquare.dataset.hits);
            hits++;

            gridSquare.dataset.hits = hits;
            let a = hits / 10;
            gridSquare.style.backgroundColor = `rgba(0, 0, 0, ${a})`;
        })
        gridContainer.appendChild(gridSquare);
    }
}

const handleNewGrid = () => {
    let input = prompt('Please choose a grid size between 1 and 100');
    if (input === null) return;
    input = Number(input);

    if (isNaN(input) || input === 0 || input < 0 || input > MAX_GRID_SIZE) {
        alert(`Please enter a number between 1 and 100`)
    } else {
        createGrid(input)
    }
}

// EVENTS AND INITIALIZATION
resetBtn.addEventListener('click', handleNewGrid);
createGrid(INITIAL_GRID_SIZE);
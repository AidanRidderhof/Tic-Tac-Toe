function Gameboard() {
    const rows = 3
    const columns = 3
    const board = [];

  // Create a 2d array that will represent the state of the game board
  // For this 2d array, row 0 will represent the top row and
  // column 0 will represent the left-most column.
  for (let i = 0; i < rows; i++) {
    board[i] = [];
    for (let j = 0; j < columns; j++) {
      board[i].push(Cell());
    }
  }

  // This will be the method of getting the entire board that our
  // UI will eventually need to render it.
  const getBoard = () => board;

  const selectCell = (row, column, player) => {
    //check value of row/column
     if (row < 0 || row >= rows || column < 0 || column >= columns) return;
    const cell = board[row][column];
    if (cell.getValue() === 0) {
      cell.fillCell(player);
    }
  }

  const printBoard = () => {
    const boardWithCellValues = board.map((row) => row.map((cell) => cell.getValue()))
    console.log(boardWithCellValues);
  };

  return { getBoard, selectCell, printBoard };
}

/*
** A Cell represents one "square" on the board and can have one of
** 0: empty
** 1: Player One X
** 2: Player 2 Y
*/

function Cell() {
  let value = 0;

  // Accept a player's value to change the value of the cell
  const fillCell = (player) => {
    value = player;
  };

  // How we will retrieve the current value of this cell through closure
  const getValue = () => value;

  return {
    fillCell,
    getValue
  };
}
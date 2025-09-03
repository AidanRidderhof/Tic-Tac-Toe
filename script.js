function gameBoard() {
    const rows = 3
    const columns = 3
    const board = [];

  // Create a 2d array that will represent the state of the game board
  // row 0 will represent the top row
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

  return { getBoard, selectCell, printBoard};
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

function gameController(
  playerOneName = "Player One",
  playerTwoName = "Player Two"
) {
  const board = gameBoard();

  const players = [
    {
      name: playerOneName,
      token: 1
    },
    {
      name: playerTwoName,
      token: 2
    }
  ];

  let activePlayer = players[0];

  const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };
  const getActivePlayer = () => activePlayer;

  const printNewRound = () => {
    board.printBoard();
    console.log(`${getActivePlayer().name}'s turn.`);
  };

  const playRound = (row, column) => {
    // Select Cell
    console.log(
      `${getActivePlayer().name} selected cell ${row} ${column}...`
    );
    board.selectCell(row, column, getActivePlayer().token);

    /*  This is where we would check for a winner and handle that logic,
        such as a win message. */

    // Switch player turn
    switchPlayerTurn();
    printNewRound();
  };

  //Check if game is won or tied
  const isOver = (board, player) => {
    const winCombos = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // cols
    [0,4,8], [2,4,6]           // diagonals
  ];

  // Check for win
  for (let combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] === player && board[b] === player && board[c] === player) {
      return player; // winner
    }
  }

  // Check for tie
  if (!board.includes(0)) {
    return 0; // tie
  }

  return null; // game not over
      
  }

  // Initial play game message
  printNewRound();

  // For the console version, we will only use playRound, but we will need
  // getActivePlayer for the UI version, so I'm revealing it now
  return {
    playRound,
    getActivePlayer
  };
}

const game = gameController();
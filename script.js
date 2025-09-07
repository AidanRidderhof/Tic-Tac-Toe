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

    //Check if win or draw
    const result = isOver(board.getBoard(), getActivePlayer().token);

    if (result == getActivePlayer().token) {
      console.log(`Congrats ${getActivePlayer().name} has  Won!`)
    }

    else if (result == 0) {
      console.log(`the game is a draw`)
    }

    else {
      // Switch player turn
      switchPlayerTurn();
      printNewRound();
    }
  };

  //Check if game is won or tied
  const isOver = (board2D, player) => {
    const board = board2D.map(row => row.map(cell => cell.getValue()));

    const winCombos = [
    // rows
      [[0,0],[0,1],[0,2]],
      [[1,0],[1,1],[1,2]],
      [[2,0],[2,1],[2,2]],
      // cols
      [[0,0],[1,0],[2,0]],
      [[0,1],[1,1],[2,1]],
      [[0,2],[1,2],[2,2]],
      // diagonals
      [[0,0],[1,1],[2,2]],
      [[0,2],[1,1],[2,0]]
    ];

  // Check for win
  for (let combo of winCombos) {
    const [[r1,c1],[r2,c2],[r3,c3]] = combo;
    if (
      board[r1][c1] === player &&
      board[r2][c2] === player &&
      board[r3][c3] === player
    ) {
      return player; // winner
    }
  }

  // Check for tie
  const flat = board.flat();
  if (!flat.includes(0)) {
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
let user1 = prompt("Enter Player 1 name")
let user2 = prompt("Enter Player 2 name")
const game = gameController(user1, user2);

const domStartGame = () => {
  const container = document.getElementById("container")
  container.innerHTML=''
  for (i=1; i<=9; i++) {
    let cell = document.createElement("div");
    cell.id = `cell-${i}`
    cell.classList.add("cell")
    container.append
  }
}

function domDisplay() {
    if (!new.target) {
    throw Error("You must use the 'new' operator to call the constructor");
}
}
function gameBoard() {
  const board = [];

  // 1d array
  for (let i = 0; i < 9; i++) {
    board[i] = Cell();
  }

  // This will be the method of getting the entire board that our
  // UI will eventually need to render it.
  const getBoard = () => board;

  const selectCell = (index, player) => {
    //check value of row/column
    if (index < 0 || index > 8) return;
    const selectedCell = board[index];
    if (selectedCell.getValue() === 0) {
    selectedCell.fillCell(player);
    }
  }

  const printBoard = () => {
    const boardWithCellValues = board.map(cell => cell.getValue())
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

  const playRound = (index) => {
    // Select Cell
    console.log(
      `${getActivePlayer().name} selected cell ${index}...`
    );
    board.selectCell(index, getActivePlayer().token);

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
  const isOver = (gameboard, player) => {
    const board = gameboard.map(cell => cell.getValue());

    const winCombos = [
    // rows
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      // cols
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      // diagonals
      [0, 4, 8],
      [2, 4, 6]
    ];

  // Check for win
  for (let combo of winCombos) {
    const [i1, i2, i3] = combo;
    if (
      board[i1] === player &&
      board[i2] === player &&
      board[i3] === player
    ) {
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
    getActivePlayer,
    getBoard: board.getBoard
  };
}


function ScreenController() {
  let user1 = prompt("Enter Player 1 name")
  let user2 = prompt("Enter Player 2 name")
  const game = gameController(user1, user2)
  const playerTurn = document.querySelector('#turn');
  const boardDiv = document.querySelector("#board")

  const updateScreen = () => {
    // clear the board
    boardDiv.textContent = "";

    // get the newest version of the board and player turn
    const board = game.getBoard()
    const activePlayer = game.getActivePlayer()

    // Display player's turn
    playerTurn.textContent = `${activePlayer.name}'s turn...`

    //render board
    board.forEach((cell, index) => {
      // create buttons
      const cellButton = document.createElement("button");
      cellButton.classList.add("cell");
      
      cellButton.dataset.num = index
      cellButton.textContent = cell.getValue();
      boardDiv.appendChild(cellButton);
    });
  }

  // Add event listener for the board
  function clickHandlerBoard(e) {
    const selectedNum = e.target.dataset.num;
    // Make sure I've clicked a cell and not the gaps in between
    if (!selectedNum) return;
    
    game.playRound(Number(selectedNum));
    updateScreen();
  }
  boardDiv.addEventListener("click", clickHandlerBoard);

  updateScreen();
}

ScreenController()
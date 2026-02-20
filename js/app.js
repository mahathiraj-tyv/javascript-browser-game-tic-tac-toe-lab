/*-------------------------------- Constants --------------------------------*/

const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

/*-------------------------------- Variables --------------------------------*/

let board;
let turn;
let winner;
let tie;

/*------------------------ Cached Element References ------------------------*/

const squareEls = document.querySelectorAll('.sqr');
const messageEl = document.querySelector('#message');
const resetBtn = document.querySelector('#reset');

/*----------------------------- Event Listeners -----------------------------*/

squareEls.forEach(square => {
  square.addEventListener('click', handleClick);
});

resetBtn.addEventListener('click', init);

/*-------------------------------- Functions --------------------------------*/

init();

function init() {
  board = ['', '', '', '', '', '', '', '', ''];
  turn = 'X';
  winner = false;
  tie = false;
  render();
}

function handleClick(event) {
  const squareIndex = parseInt(event.target.id);

  // stop if square filled or game over
  if (board[squareIndex] !== '' || winner) return;

  board[squareIndex] = turn;

  checkWinner();
  checkTie();

  render();

  if (!winner && !tie) {
    turn = turn === 'X' ? 'O' : 'X';
  }
}

function checkWinner() {
  winningCombos.forEach(combo => {
    const [a, b, c] = combo;

    if (
      board[a] !== '' &&
      board[a] === board[b] &&
      board[a] === board[c]
    ) {
      winner = true;
    }
  });
}

function checkTie() {
  if (!winner && !board.includes('')) {
    tie = true;
  }
}

function render() {
  board.forEach((value, index) => {
    squareEls[index].textContent = value;
  });

  if (winner) {
    messageEl.textContent = `🎉 ${turn} Wins!`;
  } else if (tie) {
    messageEl.textContent = "It's a Tie!";
  } else {
    messageEl.textContent = `${turn}'s Turn`;
  }
}
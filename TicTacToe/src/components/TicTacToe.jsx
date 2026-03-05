import { useState } from "react";

const TicTacToe = ({ size }) => {
  const INIT_BOARD = Array.from({ length: size }, () => Array(size).fill("_"));

  const [board, setBoard] = useState(INIT_BOARD);
  const [turn, setTurn] = useState("O");
  const [Iswinner, setIswinner] = useState(false);

  const checkwinner = (newboard) => {
    //Checking Horizontally
    for (let i = 0; i < size; i++) {
      let val = newboard[i][0];
      let j = 0;

      for (j = 0; j < size; j++) {
        if (newboard[i][j] !== val || val === "_") break;
      }

      if (j == size) return true;
    }

    //Checking Vertically
    for (let j = 0; j < size; j++) {
      let val = newboard[0][j];
      let i = 0;
      for (i = 0; i < size; i++) {
        if (newboard[i][j] !== val || val === "_") break;
      }

      if (i == size) return true;
    }

    //Checking L-->R Diagnolly
    //Starting from top left cell to bottom right cell
    let firstval = newboard[0][0];
    let i = 0;
    for (i = 0; i < size; i++) {
      if (newboard[i][i] != firstval || firstval === "_") break;
    }

    if (i == size) return true;

    //Checking R-->L Diagnolly
    //Starting from top right cell to bottom left cell
    let firstrightval = newboard[0][size - 1];
    let j = size - 1;
    let row = 0;
    for (j = size - 1; j >= 0; j--) {
      if (newboard[row][j] != firstrightval || firstrightval === "_") break;
      else row++;
    }

    //or row > size-1
    if (j < 0) {
      return true;
    }

    return false;
  };

  const handleturn = (xind, yind) => {
    //Player can not override the placed value
    if (board[xind][yind] !== "_") return;

    let newboard = JSON.parse(JSON.stringify(board));

    newboard[xind][yind] = turn;
    setBoard(newboard);

    let winner = checkwinner(newboard);

    if (winner) {
      setIswinner(true);
      return;
    }

    if (turn == "X") setTurn("O");
    else setTurn("X");
  };

  const handleReset = () => {
    setBoard(INIT_BOARD);
    setIswinner(false);
  };

  return (
    <div>
      {Iswinner ? (
        <div>Winner is {turn}</div>
      ) : (
        board.map((el, xind) => (
          <div key={xind}>
            {el.map((yel, yind) => (
              <button
                key={yind}
                className="btn"
                onClick={() => handleturn(xind, yind)}
              >
                {board[xind][yind]}
              </button>
            ))}
          </div>
        ))
      )}

      <button className="btn reset" onClick={handleReset}>
        Reset Game
      </button>
    </div>
  );
};

export default TicTacToe;

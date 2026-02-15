import { useState } from "react";
import GameBoard from "./components/GameBoard";
import Player from "./components/Player";
import GameOver from "./components/GameOver";
import winningCombination from "./winning-combination";

const INITIAL_BOARD = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function App() {
  const [gameBoard, setGameBoard] = useState(INITIAL_BOARD);
  const [activePlayer, setActivePlayer] = useState("X");
  const [totalMoves,setTotalMoves] = useState(0);
  const [players, setPlayers] = useState({
    X: "Player 1",
    O: "Player 2",
  });

  function handleSelectSquare(row, col) {
    setGameBoard((prevBoard) => {
      if (prevBoard[row][col]) return prevBoard; 

      const updatedBoard = prevBoard.map((row) => [...row]);
      updatedBoard[row][col] = activePlayer;
      return updatedBoard;
    });

    setActivePlayer((prev) => (prev === "X" ? "O" : "X"));
    setTotalMoves(prev => prev +1)
  }

  function restartGame() {
    setGameBoard(INITIAL_BOARD);
    setActivePlayer("X");
    setTotalMoves(0)
  }

  let winner = null;

  for (const combination of winningCombination) {
    const a = gameBoard[combination[0].row][combination[0].column];
    const b = gameBoard[combination[1].row][combination[1].column];
    const c = gameBoard[combination[2].row][combination[2].column];

    if (a && a === b && b === c) {
      winner = players[a];
      break;
    }
  }

  const isDraw = !winner && totalMoves == 9;

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player
            name={players.X}
            symbol="X"
            isActive={activePlayer === "X"}
            onNameChange={(e) =>
              setPlayers((prev) => ({ ...prev, X: e.target.value }))
            }
          />
          <Player
            name={players.O}
            symbol="O"
            isActive={activePlayer === "O"}
            onNameChange={(e) =>
              setPlayers((prev) => ({ ...prev, O: e.target.value }))
            }
          />
        </ol>

        {(winner || isDraw) && (
          <GameOver
            winner={winner || "Draw"}
            handleRematch={restartGame}
          />
        )}

        <GameBoard
          gameBoard={gameBoard}
          onSelectSquare={handleSelectSquare}
        />
      </div>
    </main>
  );
}

export default App;

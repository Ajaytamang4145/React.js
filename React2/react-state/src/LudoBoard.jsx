import { useState } from "react";

export default function LudoBoard() {
  let [moves, setMoves] = useState({ blue: 0, red: 0, green: 0, yellow: 0 });

  const updateBlue = () => {
    setMoves((prev) => ({ ...prev, blue: prev.blue + 1 }));
  };
  const updateYellow = () => {
    setMoves((prev) => ({ ...prev, yellow: prev.yellow + 1 }));
  };
  const updateGreen = () => {
    setMoves((prev) => ({ ...prev, green: prev.green + 1 }));
  };
  const updateRed = () => {
    setMoves((prev) => ({ ...prev, red: prev.red + 1 }));
  };
  return (
    <div>
      <p>Game Begins!</p>
      <div className="board">
        <p>Blue Moves = {moves.blue}</p>
        <button style={{ backgroundColor: "blue" }} onClick={updateBlue}>
          +1
        </button>
      </div>
      <div className="board">
        <p>Yellow Moves = {moves.yellow}</p>
        <button
          style={{ backgroundColor: "yellow", color: "black" }}
          onClick={updateYellow}
        >
          +1
        </button>
      </div>
      <div className="board">
        <p>Green Moves = {moves.green}</p>
        <button style={{ backgroundColor: "green" }} onClick={updateGreen}>
          +1
        </button>
      </div>
      <div className="board">
        <p>Red Moves = {moves.red}</p>
        <button style={{ backgroundColor: "red" }} onClick={updateRed}>
          +1
        </button>
      </div>
    </div>
  );
}

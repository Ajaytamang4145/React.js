import { useState } from "react";
import { genTicket, sum } from "./helper.js";
import Ticket from "./Ticket";

export default function Lottry({ n = 3, winCondition }) {
  let [ticket, setTicket] = useState(genTicket(n));
  let isWinning = winCondition(ticket);

  let buyTicket = () => {
    setTicket(genTicket(n));
  };

  return (
    <div>
      <h1>Lottry Game</h1>
      <Ticket ticket={ticket} />
      <button onClick={buyTicket}>Buy new Ticket</button>
      <h3>{isWinning && "Congrulation you won the game"}</h3>
    </div>
  );
}

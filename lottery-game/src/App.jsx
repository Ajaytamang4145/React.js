import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Lottry from "./lottry";
import { sum } from "./helper";

function App() {
  let winCondition = (ticket) => {
    return ticket.every((num) => num === ticket[0]);
  };

  return (
    <>
      <Lottry n={3} winCondition={winCondition} />
    </>
  );
}

export default App;

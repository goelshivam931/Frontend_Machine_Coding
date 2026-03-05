import { useState } from "react";
import TicTacToe from "./components/TicTacToe";
import "./styles.css";

export default function App() {
  return (
    <div className="App">
      <h1>Tic Tac Toe</h1>
      <TicTacToe size={4} />
    </div>
  );
}

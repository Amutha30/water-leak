// src/App.js
import React, { useState } from "react";
import WelcomePage from "./components/WelcomePage";
import InstructionsModal from "./components/InstructionsModal";
import GameBoard from "./components/GameBoard";
import GameOverScreen from "./components/GameOverScreen";
import "./App.css";

function App() {
  // stages: "welcome" | "instructions" | "game" | "gameover"
  const [stage, setStage] = useState("welcome");
  const [playerName, setPlayerName] = useState("");
  const [result, setResult] = useState(null);

  // Called by WelcomePage when player enters name and clicks Start
  function handleStart(name) {
    setPlayerName(name);
    setStage("instructions");
  }

  // Called by InstructionsModal when player clicks "Got it!"
  function handleInstructionsDone() {
    setStage("game");
  }

  // Called by GameBoard when the round ends
  function handleGameEnd(summary) {
    setResult(summary);
    setStage("gameover");
  }

  // Restart the whole flow
  function handleRestart() {
    setResult(null);
    setPlayerName("");
    setStage("welcome");
  }

  return (
    <div className="app-root">
      {stage === "welcome" && <WelcomePage onStart={handleStart} />}

      {stage === "instructions" && (
        <InstructionsModal onClose={handleInstructionsDone} playerName={playerName} />
      )}

      {stage === "game" && (
        <GameBoard playerName={playerName} onGameEnd={handleGameEnd} />
      )}

      {stage === "gameover" && (
        <GameOverScreen
          result={result}
          playerName={playerName}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}

export default App;

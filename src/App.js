// src/App.js
import React, { useState } from "react";
import WelcomePage from "./components/WelcomePage";
import InstructionsModal from "./components/InstructionsModal";
import GameBoard from "./components/GameBoard";
import GameOverScreen from "./components/GameOverScreen";
import "./App.css";

function App() {
  // stages: "welcome" | "entryVideo" | "next" | "instructions" | "game" | "outro" | "gameover"
  const [stage, setStage] = useState("welcome");
  const [playerName, setPlayerName] = useState("");
  const [result, setResult] = useState(null);

  // Called by WelcomePage when player enters name and clicks Start
  function handleStart(name) {
    setPlayerName(name);
    setStage("entryVideo"); // show intro video first
  }

  // Called after entry video finishes
  function handleEntryVideoEnd() {
    setStage("next");
  }

  // Called when Next button is clicked
  function handleNext() {
    setStage("instructions");
  }

  // Called by InstructionsModal when player clicks "Got it!"
  function handleInstructionsDone() {
    setStage("game");
  }

  // Called by GameBoard when the round ends
  function handleGameEnd(summary) {
    setResult(summary);
    setStage("outro"); // show outro video
  }

  // After outro video finishes → go to GameOver screen
  function handleOutroEnd() {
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
      {/* Welcome Page */}
      {stage === "welcome" && <WelcomePage onStart={handleStart} />}

      {/* Entry Video */}
      {stage === "entryVideo" && (
        <video
          src="/intro.mp4"   // must be in public/assets/intro.mp4
          autoPlay
          muted
          playsInline
          controls   // 👈 add controls for debugging
          onEnded={handleEntryVideoEnd}
          style={{
            width: "100%",
            height: "100vh",
            objectFit: "cover",
            backgroundColor: "black" // 👈 fallback if video fails
          }}
        >
          Sorry, your browser doesn't support embedded videos.
        </video>
      )}

      {/* Next Screen */}
      {stage === "next" && (
        <div className="next-screen">
          <h2>Ready to Save Water? 💧</h2>
          <button onClick={handleNext}>Next</button>
        </div>
      )}

      {/* Instructions */}
      {stage === "instructions" && (
        <InstructionsModal
          onClose={handleInstructionsDone}
          playerName={playerName}
        />
      )}

      {/* Game */}
      {stage === "game" && (
        <GameBoard playerName={playerName} onGameEnd={handleGameEnd} />
      )}

      {/* Outro Video */}
      {stage === "outro" && (
        <video
          src="/outro.mp4"   // must be in public/assets/outro.mp4
          autoPlay
          muted
          playsInline
          controls   // 👈 keep until confirmed working
          onEnded={handleOutroEnd}
          style={{
            width: "100%",
            height: "100vh",
            objectFit: "cover",
            backgroundColor: "black"
          }}
        >
          Sorry, your browser doesn't support embedded videos.
        </video>
      )}

      {/* Game Over */}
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

import React, { useState } from "react";
import "./WelcomePage.css";

function WelcomePage({ onStart }) {
  const [playerName, setPlayerName] = useState("");
  const [error, setError] = useState("");

  function handleStart() {
    if (!playerName.trim()) {
      setError("Please enter your name before starting!");
      return;
    }
    setError("");
    onStart(playerName);
  }

  return (
    <div className="welcome-container">
      <div className="welcome-content">
        <h1 className="welcome-title">💧 Leak Detective: Save the Drop! 🪣</h1>

        <p className="welcome-subtitle">Catch the leaks and save water!</p>

        <input
          type="text"
          className="name-input"
          placeholder="Enter your name"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
        />

        {error && <p className="error-message">{error}</p>}

        <button className="start-button" onClick={handleStart}>
          Start Game
        </button>
      </div>

      <div className="animated-background">
        <div className="drop"></div>
        <div className="drop"></div>
        <div className="drop"></div>
      </div>
    </div>
  );
}

export default WelcomePage;

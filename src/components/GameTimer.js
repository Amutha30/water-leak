import React from "react";

function GameTimer({ timeLeft }) {
  return (
    <div className="game-timer">
      <div className="timer-label">Time</div>
      <div className="timer-value">{timeLeft}s</div>
    </div>
  );
}

export default GameTimer;

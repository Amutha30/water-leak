import React from "react";
import "./InstructionsModal.css";

function InstructionsModal({ onClose }) {
  return (
    <div className="instructions-overlay">
      <div className="instructions-modal">
        <h2 className="instructions-title">📖 How to Play</h2>

        <ul className="instructions-list">
          <li>
            <span className="emoji">🪣</span> Move the bucket using{" "}
            <strong>arrow keys</strong> (← →) or by <strong>dragging</strong>{" "}
            with your mouse/touch.
          </li>
          <li>
            <span className="emoji">💧</span> Catch the leaking water drops to{" "}
            <strong>save water!</strong>
          </li>
          <li>
            <span className="emoji">🚰</span> Each missed leak makes your{" "}
            <strong>water meter</strong> go down.
          </li>
          <li>
            <span className="emoji">💡</span> Watch out for{" "}
            <strong>trivia bubbles</strong> with fun water facts!
          </li>
        </ul>

        <div className="bucket-animation">
          <div className="bucket">🪣</div>
          <div className="drop">💧</div>
        </div>

        <button className="gotit-button" onClick={onClose}>
          Got it! Let’s Play 🎮
        </button>
      </div>
    </div>
  );
}

export default InstructionsModal;

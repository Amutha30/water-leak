// src/components/TriviaBubble.js
import React from "react";
import "./TriviaBubble.css";

function TriviaBubble({ message }) {
  if (!message) return null; // don't render if no message

  return (
    <div className="trivia-bubble show">
      {message}
    </div>
  );
}

export default TriviaBubble;

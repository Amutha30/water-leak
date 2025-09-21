import React, { useEffect } from "react";

function Bucket({ x, boardWidth, setBucketX }) {
  const width = 100;
  const y = 460; // bucket vertical position

  // Keyboard controls
  useEffect(() => {
    function handleKey(e) {
      setBucketX((prev) => {
        if (e.key === "ArrowLeft") return Math.max(width / 2, prev - 20);
        if (e.key === "ArrowRight")
          return Math.min(boardWidth - width / 2, prev + 20);
        return prev;
      });
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [boardWidth, setBucketX]);

  // Mouse drag
  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    const mouseX = e.clientX - rect.left;
    setBucketX(Math.max(width / 2, Math.min(boardWidth - width / 2, mouseX)));
  }

  return (
    <div
      className="bucket"
      style={{
        position: "absolute",
        left: x - width / 2,
        top: y,
        fontSize: "2rem",     // controls bucket size
        pointerEvents: "none", // avoids blocking leaks
        userSelect: "none",
      }}
      onMouseMove={handleMouseMove}
    >
      🪣
    </div>
  );
}

export default Bucket;

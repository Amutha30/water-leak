import React from "react";

function Leak({ x, y }) {
  return (
    <div
      className="leak"
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: "translate(-50%, -50%)",
      }}
    >
      💧
    </div>
  );
}

export default Leak;

import React from "react";

function LeakSpot({ id, x, y, onFix }) {
  const style = {
    position: "absolute",
    left: x,
    top: y,
    transform: "translate(-50%, -50%)",
  };

  return (
    <div className="leak-spot" style={style} onClick={onFix}>
      <div className="leak-ripple" />
      <div className="leak-drop" />
    </div>
  );
}

export default LeakSpot;

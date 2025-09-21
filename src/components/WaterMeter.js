import React from "react";

function WaterMeter({ remaining = 100 }) {
  const pct = Math.max(0, Math.min(100, remaining));
  return (
    <div className="water-meter">
      <div className="meter-label">Water Tank</div>
      <div className="tank">
        <div className="tank-fill" style={{ height: `${pct}%` }} />
      </div>
      <div className="meter-value">{pct.toFixed(1)}%</div>
    </div>
  );
}

export default WaterMeter;

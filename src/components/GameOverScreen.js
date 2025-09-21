import React, { useEffect, useRef } from "react";
// optional extra file, but styles below are in App.css too

export default function GameOverScreen({ result, playerName = "Player", onRestart }) {
  const confettiContainer = useRef(null);

  useEffect(() => {
    // Create simple confetti elements for celebration
    const container = confettiContainer.current;
    if (!container) return;

    const colors = ["#04befe", "#00c2a8", "#ffd166", "#ff7ab6", "#9be7ff"];
    const count = 28;

    const createPiece = (i) => {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.background = colors[i % colors.length];
      el.style.left = `${Math.random() * 100}%`;
      el.style.width = `${8 + Math.random() * 10}px`;
      el.style.height = `${8 + Math.random() * 10}px`;
      el.style.opacity = `${0.7 + Math.random() * 0.3}`;
      el.style.transform = `translateY(-10vh) rotate(${Math.random() * 360}deg)`;
      el.style.animationDelay = `${Math.random() * 0.6}s`;
      container.appendChild(el);
      // Remove after animation
      setTimeout(() => {
        try { container.removeChild(el); } catch (e) {}
      }, 4200);
    };

    for (let i = 0; i < count; i++) createPiece(i);

    // optional: repeating gentle water sparkles
    const sparkleInterval = setInterval(() => {
      const s = document.createElement("div");
      s.className = "water-sparkle";
      s.style.left = `${20 + Math.random() * 60}%`;
      s.style.top = `${20 + Math.random() * 40}%`;
      container.appendChild(s);
      setTimeout(() => { try { container.removeChild(s); } catch(e){} }, 1800);
    }, 900);

    return () => clearInterval(sparkleInterval);
  }, []);

  return (
    <div className="gameover-root">
      <div className="gameover-center">
        <div className="gameover-card">
          <h1 className="gameover-title">Round Over</h1>

          <div className="stats-row">
            <div className="stat">
              <div className="stat-icon">💧</div>
              <div className="stat-body">
                <div className="stat-label">Leaks caught</div>
                <div className="stat-value">{result?.leaksCaught ?? 0}</div>
              </div>
            </div>

            <div className="stat">
              <div className="stat-icon">😅</div>
              <div className="stat-body">
                <div className="stat-label">Leaks missed</div>
                <div className="stat-value">{result?.leaksMissed ?? 0}</div>
              </div>
            </div>

            <div className="stat">
              <div className="stat-icon">🪣</div>
              <div className="stat-body">
                <div className="stat-label">Water saved</div>
                <div className="stat-value">{(result?.waterSaved ?? 0).toFixed(1)} L</div>
              </div>
            </div>

            <div className="stat">
              <div className="stat-icon">💦</div>
              <div className="stat-body">
                <div className="stat-label">Water lost</div>
                <div className="stat-value">{(result?.waterLost ?? 0).toFixed(1)} L</div>
              </div>
            </div>
          </div>

          <div className="funfact">
            <strong>Fun Fact:</strong> {result?.funFact ?? "Small fixes add up — you made a difference!"}
          </div>

          <div className="gameover-actions">
            <button className="playagain-btn" onClick={onRestart}>Play Again</button>
          </div>
        </div>
      </div>

      {/* celebration / decorative layer */}
      <div ref={confettiContainer} className="confetti-layer" aria-hidden="true" />
    </div>
  );
}

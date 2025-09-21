import React, { useState, useEffect, useRef } from "react";
import Leak from "./Leak";
import Bucket from "./Bucket";
import WaterMeter from "./WaterMeter";
import GameTimer from "./GameTimer";
import TriviaBubble from "./TriviaBubble";

const BOARD_WIDTH = 800;
const BOARD_HEIGHT = 500;
const LEAK_INTERVAL = 1200;
const LEAK_SPEED = 2;

const TRIVIA_MESSAGES = [
  "Fixing leaks can save 10% on your water bill!",
  "A dripping faucet can waste 3,000 gallons per year!",
  "Short showers save water and energy!",
  "Reusing rainwater helps plants grow 🌱",
];

function GameBoard({ onGameEnd, roundLength = 30 }) {
  const [bucketX, setBucketX] = useState(BOARD_WIDTH / 2);
  const [leaks, setLeaks] = useState([]);
  const [timeLeft, setTimeLeft] = useState(roundLength);
  const [caught, setCaught] = useState(0);
  const [missed, setMissed] = useState(0);

  // trivia state
  const [trivia, setTrivia] = useState(null);

  const gameRef = useRef(null);
  const gameStartRef = useRef(Date.now());

  const BUCKET_WIDTH = 100;
  const BUCKET_Y = BOARD_HEIGHT - 40;

  // spawn leaks
  useEffect(() => {
    const spawn = setInterval(() => {
      const id = Math.random().toString(36).slice(2);
      const x = Math.random() * (BOARD_WIDTH - 30) + 15;
      setLeaks((prev) => [...prev, { id, x, y: 0 }]);
    }, LEAK_INTERVAL);
    return () => clearInterval(spawn);
  }, []);

  // animate leaks
  useEffect(() => {
    let anim;
    function update() {
      setLeaks((prev) =>
        prev
          .map((leak) => ({ ...leak, y: leak.y + LEAK_SPEED }))
          .filter((leak) => {
            const bucketLeft = bucketX - BUCKET_WIDTH / 2 - 20;
            const bucketRight = bucketX + BUCKET_WIDTH / 2 + 20;
            const closeToBucket = Math.abs(leak.y - BUCKET_Y) < 25;

            if (closeToBucket && leak.x >= bucketLeft && leak.x <= bucketRight) {
              setCaught((c) => c + 1);
              return false;
            }
            if (leak.y > BOARD_HEIGHT) {
              setMissed((m) => m + 1);
              return false;
            }
            return true;
          })
      );
      anim = requestAnimationFrame(update);
    }
    anim = requestAnimationFrame(update);
    return () => cancelAnimationFrame(anim);
  }, [bucketX]);

  // round timer
  useEffect(() => {
    const t = setInterval(() => {
      const elapsed = (Date.now() - gameStartRef.current) / 1000;
      const left = Math.max(0, roundLength - elapsed);
      setTimeLeft(left.toFixed(1));
      if (left <= 0) {
        clearInterval(t);
        onGameEnd({
          leaksCaught: caught,
          leaksMissed: missed,
          waterSaved: caught * 0.5,
          waterLost: missed * 0.5,
          funFact: "Catching leaks saves water for the whole community!",
        });
      }
    }, 100);
    return () => clearInterval(t);
  }, [caught, missed, onGameEnd, roundLength]);

  // trivia popup timer
  useEffect(() => {
    const triviaTimer = setInterval(() => {
      const msg = TRIVIA_MESSAGES[Math.floor(Math.random() * TRIVIA_MESSAGES.length)];
      setTrivia(msg);
      // hide after 4 seconds
      setTimeout(() => setTrivia(null), 4000);
    }, 8000); // every 8s show trivia
    return () => clearInterval(triviaTimer);
  }, []);

  return (
    <div className="game-wrapper">
      <div className="hud-row">
        <WaterMeter remaining={100 - missed * 2} />
        <GameTimer timeLeft={timeLeft} />
        <div className="hud-stats">
          <div>Caught: {caught}</div>
          <div>Missed: {missed}</div>
        </div>
      </div>

      <div
        ref={gameRef}
        className="game-board"
        style={{ width: BOARD_WIDTH, height: BOARD_HEIGHT, position: "relative" }}
      >
        {leaks.map((leak) => (
          <Leak key={leak.id} x={leak.x} y={leak.y} />
        ))}
        <Bucket x={bucketX} boardWidth={BOARD_WIDTH} setBucketX={setBucketX} />

        {trivia && <TriviaBubble message={trivia} />}
      </div>
    </div>
  );
}

export default GameBoard;

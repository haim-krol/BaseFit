import React, { useState, useEffect, useRef } from "react";

export default function Timer({ seconds = 60, onFinish, autoStart = false }) {
  const [time, setTime] = useState(seconds);
  const [running, setRunning] = useState(autoStart);
  const intervalRef = useRef(null);

  useEffect(() => {
    setTime(seconds);
  }, [seconds]);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((t) => {
          if (t <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            if (onFinish) onFinish();
            if (navigator?.vibrate) navigator.vibrate(200);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  function start() {
    setRunning(true);
  }
  function pause() {
    setRunning(false);
  }
  function reset() {
    setRunning(false);
    setTime(seconds);
  }

  const mm = String(Math.floor(time / 60)).padStart(2, "0");
  const ss = String(time % 60).padStart(2, "0");

  return (
    <div className="flex items-center gap-3">
      <div className="text-2xl font-mono">
        {mm}:{ss}
      </div>
      <div className="flex gap-2">
        {!running ? (
          <button className="btn" onClick={start}>
            Start
          </button>
        ) : (
          <button className="btn bg-gray-600" onClick={pause}>
            Pause
          </button>
        )}
        <button className="btn bg-white text-primary border" onClick={reset}>
          Reset
        </button>
      </div>
    </div>
  );
}

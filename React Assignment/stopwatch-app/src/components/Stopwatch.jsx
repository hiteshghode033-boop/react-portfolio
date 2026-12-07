
import  { useState, useEffect } from "react";

function Stopwatch() {
  const [time, setTime] = useState(0);
  const [status, setStatus] = useState("stopped");

  useEffect(() => {
    let timer;

    if (status === "running") {
      timer = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    }

    return () => clearInterval(timer);
  }, [status]);

  const handleStart = () => {
    setTime(0);
    setStatus("running");
  };

  const handleStop = () => {
    setStatus("stopped");
    setTime(0);
  };

  const handlePause = () => {
    setStatus("paused");
  };

  const handleResume = () => {
    setStatus("running");
  };

  return (
    <div>
      <h1>Stopwatch</h1>

      <h2>{time} Seconds</h2>

      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handlePause}>Pause</button>
      <button onClick={handleResume}>Resume</button>
    </div>
  );
}

export default Stopwatch;

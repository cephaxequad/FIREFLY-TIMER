import { useEffect, useRef, useState } from "react";

const WORK = 25 * 60;
const SHORT_BREAK = 5 * 60;
const LONG_BREAK = 15 * 60;

export default function usePomodoro() {
  const [mode, setMode] = useState<"work" | "short" | "long">("work");
  const [timeLeft, setTimeLeft] = useState(WORK);
  const [running, setRunning] = useState(false);
  const [completedSessions, setCompletedSessions] = useState(0);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setRunning(false);

            if (mode === "work") {
              setCompletedSessions((count) => count + 1);
            }

            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running, mode]);

  const start = () => setRunning(true);
  const pause = () => setRunning(false);

  const setWork = () => {
    setRunning(false);
    setMode("work");
    setTimeLeft(WORK);
  };

  const setShortBreak = () => {
    setRunning(false);
    setMode("short");
    setTimeLeft(SHORT_BREAK);
  };

  const setLongBreak = () => {
    setRunning(false);
    setMode("long");
    setTimeLeft(LONG_BREAK);
  };

  const reset = () => {
    setRunning(false);

    if (mode === "work") setTimeLeft(WORK);
    if (mode === "short") setTimeLeft(SHORT_BREAK);
    if (mode === "long") setTimeLeft(LONG_BREAK);
  };

  return {
    mode,
    timeLeft,
    running,
    completedSessions,

    start,
    pause,
    reset,

    setWork,
    setShortBreak,
    setLongBreak,
  };
}
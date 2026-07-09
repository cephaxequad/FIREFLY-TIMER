import { useEffect, useRef, useState } from "react";
import { sendFinishedNotification } from "../services/NotificationService"; // Integrated service imports
import { playAlarm } from "../services/SoundService";
import { vibrate } from "../utils/vibration";

export default function useCountdown(initialTime: number) {
  const [timeLeft, setTimeLeft] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);

  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        // Converted the state updater payload callback into an async workflow context block
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(intervalRef.current!);
            setIsRunning(false);

            // Triggering your countdown completion actions asynchronously
            (async () => {
              try {
                await playAlarm();
                await sendFinishedNotification();
                await vibrate();
              } catch (error) {
                console.error("Failed to execute focus end trigger sequence.", error);
              }
            })();

            return 0;
          }

          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning]);

  function start() {
    setIsRunning(true);
  }

  function pause() {
    setIsRunning(false);
  }

  function reset() {
    setIsRunning(false);
    setTimeLeft(initialTime);
  }

  function addMinute() {
    setTimeLeft((prev) => prev + 60);
  }

  function subtractMinute() {
    setTimeLeft((prev) => Math.max(prev - 60, 0));
  }

  return {
    timeLeft,
    isRunning,
    start,
    pause,
    reset,
    addMinute,
    subtractMinute,
  };
}

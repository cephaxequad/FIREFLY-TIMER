import React, { createContext, useContext, useState } from "react";

type TimerContextType = {
  seconds: number;
  setSeconds: React.Dispatch<React.SetStateAction<number>>;

  running: boolean;
  setRunning: React.Dispatch<React.SetStateAction<boolean>>;
};

const TimerContext = createContext<TimerContextType | null>(null);

export const TimerProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [seconds, setSeconds] = useState(25 * 60);

  const [running, setRunning] = useState(false);

  return (
    <TimerContext.Provider
      value={{
        seconds,
        setSeconds,
        running,
        setRunning,
      }}
    >
      {children}
    </TimerContext.Provider>
  );
};

export const useTimer = () => {
  const context = useContext(TimerContext);

  if (!context) {
    throw new Error("useTimer must be used inside TimerProvider");
  }

  return context;
};
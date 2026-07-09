import React, { useEffect } from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";

import CustomButton from "../../components/CustomButton";
import ProgressRing from "../../components/ProgressRing"; // Integrated component file path reference safely here
import TimerDisplay from "../../components/TimerDisplay";

import { useTimer } from "../../context/TimerContext";
import { formatTime } from "../../utils/formatTime";

export default function HomeScreen() {
  const {
    seconds,
    setSeconds,
    running,
    setRunning,
  } = useTimer();

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (running && seconds > 0) {
      interval = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [running, seconds]);

  // Calculates the current percentage ratio out of the default 25-minute Pomodoro duration frame
  const progress = seconds / (25 * 60);

  return (
    <SafeAreaView style={styles.container}>
      {/* Centered layout area housing the live circular progress indicator tracker and clock text */}
      <View style={styles.progressCenterWrapper}>
        <ProgressRing progress={progress} />

        <TimerDisplay
          time={formatTime(seconds)}
        />
      </View>

      <View style={styles.row}>
        <CustomButton
          title="START"
          onPress={() => setRunning(true)}
        />

        <CustomButton
          title="PAUSE"
          onPress={() => setRunning(false)}
        />
      </View>

      <View style={styles.row}>
        <CustomButton
          title="RESET"
          onPress={() => {
            setRunning(false);
            setSeconds(25 * 60);
          }}
        />

        <CustomButton
          title="+1 MIN"
          onPress={() =>
            setSeconds((prev) => prev + 60)
          }
        />
      </View>

      <View style={styles.row}>
        <CustomButton
          title="-1 MIN"
          onPress={() =>
            setSeconds((prev) =>
              Math.max(prev - 60, 0)
            )
          }
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F19",
    justifyContent: "center",
  },
  progressCenterWrapper: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  row: {
    flexDirection: "row",
    justifyContent: "center",
  },
});

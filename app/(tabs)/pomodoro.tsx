import React from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import CustomButton from "../../components/CustomButton";
import usePomodoro from "../../hooks/usePomodoro";
import { formatTime } from "../../utils/formatTime";

export default function PomodoroScreen() {
  const {
    mode,
    timeLeft,
    completedSessions,

    start,
    pause,
    reset,

    setWork,
    setShortBreak,
    setLongBreak,
  } = usePomodoro();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>🍅 POMODORO</Text>

      <Text style={styles.mode}>
        {mode.toUpperCase()}
      </Text>

      <Text style={styles.timer}>
        {formatTime(timeLeft)}
      </Text>

      <View style={styles.row}>
        <CustomButton
          title="WORK"
          onPress={setWork}
        />

        <CustomButton
          title="BREAK"
          onPress={setShortBreak}
        />
      </View>

      <View style={styles.row}>
        <CustomButton
          title="LONG"
          onPress={setLongBreak}
        />

        <CustomButton
          title="RESET"
          onPress={reset}
        />
      </View>

      <View style={styles.row}>
        <CustomButton
          title="START"
          onPress={start}
        />

        <CustomButton
          title="PAUSE"
          onPress={pause}
        />
      </View>

      <Text style={styles.sessions}>
        Completed Sessions: {completedSessions}
      </Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F19",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    color: "#F4B400",
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
  },

  mode: {
    color: "#FFFFFF",
    fontSize: 24,
    textAlign: "center",
    marginTop: 20,
  },

  timer: {
    color: "#FFFFFF",
    fontSize: 70,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 40,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 8,
  },

  sessions: {
    marginTop: 40,
    textAlign: "center",
    color: "#F4B400",
    fontSize: 18,
    fontWeight: "600",
  },
});
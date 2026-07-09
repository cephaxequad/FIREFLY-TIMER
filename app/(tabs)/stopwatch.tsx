import React from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import CustomButton from "../../components/CustomButton";
import LapCard from "../../components/LapCard";
import useStopwatch from "../../hooks/useStopwatch";
import { formatTime } from "../../utils/formatTime";

export default function StopwatchScreen() {
  const {
    seconds,
    running,
    laps,
    start,
    pause,
    reset,
    lap,
  } = useStopwatch();

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>STOPWATCH</Text>

      <Text style={styles.timer}>
        {formatTime(seconds)}
      </Text>

      <View style={styles.buttons}>
        <CustomButton
          title="START"
          onPress={start}
        />

        <CustomButton
          title="PAUSE"
          onPress={pause}
        />
      </View>

      <View style={styles.buttons}>
        <CustomButton
          title="RESET"
          onPress={reset}
        />

        <CustomButton
          title="LAP"
          onPress={lap}
        />
      </View>

      <FlatList
        data={laps}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item, index }) => (
          <LapCard
            lap={laps.length - index}
            time={formatTime(item)}
          />
        )}
        contentContainerStyle={{ paddingTop: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B0F19",
    padding: 20,
  },

  title: {
    color: "#F4B400",
    fontSize: 28,
    fontWeight: "700",
    textAlign: "center",
    marginTop: 20,
  },

  timer: {
    color: "#FFFFFF",
    fontSize: 72,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 40,
  },

  buttons: {
    flexDirection: "row",
    justifyContent: "center",
    marginBottom: 12,
  },
});
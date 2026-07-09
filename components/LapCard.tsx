import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  lap: number;
  time: string;
};

export default function LapCard({ lap, time }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.lap}>Lap {lap}</Text>

      <Text style={styles.time}>{time}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#161B22",
    padding: 16,
    borderRadius: 14,
    marginVertical: 6,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  lap: {
    color: "#F4B400",
    fontWeight: "700",
    fontSize: 16,
  },

  time: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
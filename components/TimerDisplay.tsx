import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  time: string;
};

export default function TimerDisplay({
  time,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        🪰 FIREFLY
      </Text>

      <Text style={styles.time}>
        {time}
      </Text>

      <Text style={styles.subtitle}>
        Stay focused.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    position: "absolute",
  },

  logo: {
    color: "#F4B400",
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 20,
  },

  time: {
    fontSize: 60,
    color: "white",
    fontWeight: "bold",
  },

  subtitle: {
    color: "#888",
    marginTop: 15,
    fontSize: 18,
  },
});
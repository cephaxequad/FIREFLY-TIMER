import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  duration: string;
  date: string;
};

export default function HistoryCard({
  title,
  duration,
  date,
}: Props) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.date}>{date}</Text>
      </View>

      <Text style={styles.duration}>
        {duration}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#161B22",
    borderRadius: 16,
    padding: 18,
    marginVertical: 8,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#F4B400",
    fontSize: 18,
    fontWeight: "700",
  },

  date: {
    color: "#888",
    marginTop: 6,
  },

  duration: {
    color: "white",
    fontSize: 18,
    fontWeight: "700",
  },
});
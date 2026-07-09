import React from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  value: string;
};

export default function StatisticCard({
  title,
  value,
}: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.value}>{value}</Text>

      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#161B22",
    borderRadius: 18,
    padding: 25,
    width: "47%",
    marginBottom: 18,
  },

  value: {
    color: "#F4B400",
    fontSize: 32,
    fontWeight: "bold",
  },

  title: {
    color: "white",
    marginTop: 10,
    fontSize: 16,
  },
});
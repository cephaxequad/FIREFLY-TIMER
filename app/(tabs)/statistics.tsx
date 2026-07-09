import React from "react";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

import StatisticCard from "../../components/StatisticCard";

export default function StatisticsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Statistics
      </Text>

      <View style={styles.grid}>
        <StatisticCard
          title="Focus Sessions"
          value="12"
        />

        <StatisticCard
          title="Hours Focused"
          value="8.4"
        />

        <StatisticCard
          title="Current Streak"
          value="6"
        />

        <StatisticCard
          title="Best Streak"
          value="18"
        />

        <StatisticCard
          title="Completed"
          value="87%"
        />

        <StatisticCard
          title="Today's Focus"
          value="2h 10m"
        />
      </View>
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
    fontSize: 30,
    fontWeight: "700",
    marginBottom: 25,
    textAlign: "center",
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
import { Ionicons } from "@expo/vector-icons"; // Added cross-platform icon pack
import React, { useEffect, useState } from "react";
import {
    FlatList,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from "react-native";

import CustomButton from "../../components/CustomButton";
import HistoryCard from "../../components/HistoryCard";
import {
    clearHistory,
    loadHistory,
    saveHistory,
} from "../../services/StorageService";

type HistoryItem = {
  id: string;
  title: string;
  duration: string;
  date: string;
};

export default function HistoryScreen() {
  const [history, setHistory] = useState<HistoryItem[]>([]);

  useEffect(() => {
    async function getHistory() {
      // Force clear out any old emoji records stuck in storage cache
      const saved = await loadHistory();
      const hasOldEmoji = saved.some(item => item.title.includes("🍅"));

      if (saved.length === 0 || hasOldEmoji) {
        // Upgraded clean title definition tag text string
        const demo = [
          {
            id: "1",
            title: "Focus Session",
            duration: "25:00",
            date: "Today",
          },
        ];

        setHistory(demo);
        await saveHistory(demo);
      } else {
        setHistory(saved);
      }
    }

    getHistory();
  }, []);

  async function clearAll() {
    setHistory([]);
    await clearHistory();
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Session History</Text>

      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.cardRowWrapper}>
            {/* Real cross-platform vector clock icon to replace text emoji badges */}
            <Ionicons name="time-heading" size={22} color="#F4B400" style={styles.cardIcon} />
            <View style={{ flex: 1 }}>
              <HistoryCard
                title={item.title}
                duration={item.duration}
                date={item.date}
              />
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.empty}>No sessions yet.</Text>
        }
      />

      <View style={{ alignItems: "center", marginTop: 15 }}>
        <CustomButton
          title="CLEAR HISTORY"
          onPress={clearAll}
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
    textAlign: "center",
    marginBottom: 25,
  },
  cardRowWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#161B26", // Matches your card panels layout background
    borderRadius: 12,
    marginBottom: 12,
    paddingHorizontal: 12,
  },
  cardIcon: {
    marginRight: 4,
  },
  empty: {
    color: "#888",
    textAlign: "center",
    marginTop: 40,
    fontSize: 18,
  },
});

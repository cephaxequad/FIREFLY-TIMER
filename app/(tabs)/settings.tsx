import React, { useEffect, useState } from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
} from "react-native";

import SettingsItem from "../../components/SettingsItem";

import {
    defaultSettings,
    loadSettings,
    saveSettings,
} from "../../services/StorageService";

export default function SettingsScreen() {
  const [settings, setSettings] =
    useState(defaultSettings);

  useEffect(() => {
    async function getSettings() {
      const saved = await loadSettings();

      if (saved) {
        setSettings(saved);
      }
    }

    getSettings();
  }, []);

  function updateSetting(
    key: keyof typeof defaultSettings,
    value: boolean
  ) {
    const updated = {
      ...settings,
      [key]: value,
    };

    setSettings(updated);

    saveSettings(updated);
  }

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>
        Settings
      </Text>

      <SettingsItem
        title="Dark Mode"
        value={settings.darkMode}
        onValueChange={(v) =>
          updateSetting("darkMode", v)
        }
      />

      <SettingsItem
        title="Notifications"
        value={settings.notifications}
        onValueChange={(v) =>
          updateSetting("notifications", v)
        }
      />

      <SettingsItem
        title="Vibration"
        value={settings.vibration}
        onValueChange={(v) =>
          updateSetting("vibration", v)
        }
      />

      <SettingsItem
        title="Alarm Sound"
        value={settings.sound}
        onValueChange={(v) =>
          updateSetting("sound", v)
        }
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
    fontSize: 30,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 25,
  },
});
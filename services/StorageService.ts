import AsyncStorage from "@react-native-async-storage/async-storage";

export const StorageKeys = {
  HISTORY: "@firefly_history",
  SETTINGS: "@firefly_settings",
  STATS: "@firefly_stats",
};

export type HistoryItem = {
  id: string;
  title: string;
  duration: string;
  date: string;
};

export const defaultSettings = {
  darkMode: true,
  notifications: true,
  vibration: true,
  sound: true,

  pomodoro: 25,
  shortBreak: 5,
  longBreak: 15,
};

export async function saveHistory(history: HistoryItem[]) {
  await AsyncStorage.setItem(
    StorageKeys.HISTORY,
    JSON.stringify(history)
  );
}

export async function loadHistory(): Promise<HistoryItem[]> {
  const value = await AsyncStorage.getItem(StorageKeys.HISTORY);

  if (!value) return [];

  return JSON.parse(value);
}

export async function addHistory(item: HistoryItem) {
  const history = await loadHistory();

  history.unshift(item);

  await saveHistory(history);
}

export async function clearHistory() {
  await AsyncStorage.removeItem(StorageKeys.HISTORY);
}

export async function saveSettings(settings: typeof defaultSettings) {
  await AsyncStorage.setItem(
    StorageKeys.SETTINGS,
    JSON.stringify(settings)
  );
}

export async function loadSettings() {
  const value = await AsyncStorage.getItem(StorageKeys.SETTINGS);

  return value ? JSON.parse(value) : defaultSettings;
}
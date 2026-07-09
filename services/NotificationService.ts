import * as Device from "expo-device";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export async function registerNotifications() {
  if (!Device.isDevice) return;

  const { status } =
    await Notifications.requestPermissionsAsync();

  if (status !== "granted") return;
}

export async function sendFinishedNotification() {
  await Notifications.scheduleNotificationAsync({
    content: {
      title: "🔥 FIREFLY TIMER",
      body: "Your focus session has finished.",
      sound: true,
    },
    trigger: null,
  });
}
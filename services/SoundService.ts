import { Audio } from "expo-av";

let sound: Audio.Sound | undefined;

export async function playAlarm() {
  const { sound: playback } =
    await Audio.Sound.createAsync(
      require("../assets/sounds/bell.mp3")
    );

  sound = playback;

  await sound.playAsync();
}

export async function stopAlarm() {
  if (!sound) return;

  await sound.stopAsync();
}
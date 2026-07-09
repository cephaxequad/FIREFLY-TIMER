import React from "react";
import { StyleSheet, View } from "react-native";
import Svg, {
    Circle,
    Defs,
    LinearGradient,
    Stop,
} from "react-native-svg";

const SIZE = 300;
const STROKE = 14;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

type Props = {
  progress: number;
};

export default function ProgressRing({
  progress,
}: Props) {
  const offset =
    CIRCUMFERENCE -
    Math.min(Math.max(progress, 0), 1) * CIRCUMFERENCE;

  return (
    <View style={styles.container}>
      <Svg width={SIZE} height={SIZE}>
        <Defs>
          <LinearGradient
            id="gradient"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <Stop offset="0%" stopColor="#FFD54F" />
            <Stop offset="100%" stopColor="#F4B400" />
          </LinearGradient>
        </Defs>

        <Circle
          stroke="#252A36"
          fill="transparent"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
        />

        <Circle
          stroke="url(#gradient)"
          fill="transparent"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={RADIUS}
          strokeWidth={STROKE}
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={offset}
          rotation="-90"
          origin={`${SIZE / 2}, ${SIZE / 2}`}
        />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
});
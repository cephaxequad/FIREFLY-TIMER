import React from "react";
import {
    StyleSheet,
    Text,
    TouchableOpacity,
} from "react-native";

type Props = {
  title: string;
  onPress: () => void;
};

export default function CustomButton({
  title,
  onPress,
}: Props) {
  return (
    <TouchableOpacity
      style={styles.button}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <Text style={styles.text}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: "#F4B400",

    paddingVertical: 15,

    paddingHorizontal: 30,

    borderRadius: 30,

    marginHorizontal: 8,

    marginVertical: 8,

    minWidth: 135,

    alignItems: "center",
  },

  text: {
    color: "#111827",

    fontWeight: "700",

    fontSize: 16,
  },
});
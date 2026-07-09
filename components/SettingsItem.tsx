import React from "react";
import {
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

type Props = {
  title: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

export default function SettingsItem({
  title,
  value,
  onValueChange,
}: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: "#555",
          true: "#F4B400",
        }}
        thumbColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#161B22",
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "600",
  },
});
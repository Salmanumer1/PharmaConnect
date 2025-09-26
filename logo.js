import React from "react";
import { Text, StyleSheet } from "react-native";

export default function Logo() {
  return (
    <Text style={styles.logoText}>
      Pharma<Text style={styles.plus}>Connect+</Text>
    </Text>
  );
}

const styles = StyleSheet.create({
  logoText: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#FF8E29", // Vibrant Orange (primary)
  },
  plus: {
    color: "#0D47A1", // Navy Blue for the + part
  },
});

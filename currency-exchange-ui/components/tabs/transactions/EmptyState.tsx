import React from "react";
import { StyleSheet, Text, View } from "react-native";

const EmptyState = () => (
  <View style={styles.container}>
    <Text style={styles.title}>No transactions yet</Text>
    <Text style={styles.subtitle}>Start exchanging to see your history</Text>
  </View>
);

export default EmptyState;

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    paddingVertical: 60,
  },
  title: {
    fontSize: 16,
    color: "#6B7280",
    fontWeight: "500",
  },
  subtitle: {
    fontSize: 14,
    color: "#9CA3AF",
    marginTop: 6,
  },
});

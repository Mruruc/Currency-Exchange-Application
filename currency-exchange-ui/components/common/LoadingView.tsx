import React from "react";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

interface LoadingViewProps {
  message?: string;
}

const LoadingView = ({ message = "Loading..." }: LoadingViewProps) => (
  <View style={styles.container}>
    <ActivityIndicator size="large" color="#6D5FFD" />
    {message && <Text style={styles.text}>{message}</Text>}
  </View>
);

export default LoadingView;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  text: {
    marginTop: 8,
    color: "#6B7280",
    fontSize: 14,
  },
});

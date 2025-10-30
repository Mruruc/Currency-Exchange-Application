import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ExchangeHeader = () => {
  return (
    <View style={styles.header}>
      <Text style={styles.title}>Currency Exchange</Text>
      <Text style={styles.subtitle}>PLN Base Exchange</Text>
    </View>
  );
};

export default ExchangeHeader;

const styles = StyleSheet.create({
  header: {
    backgroundColor: "#6D5FFD",
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  title: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    color: "#E5E7EB",
    fontSize: 13,
    marginTop: 4,
  },
});

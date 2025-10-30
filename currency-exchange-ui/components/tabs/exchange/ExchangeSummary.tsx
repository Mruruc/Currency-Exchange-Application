import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const ExchangeSummary = ({ fromCurrency, toCurrency, rate }) => (
  <View style={styles.container}>
    <View style={styles.row}>
      <Text style={styles.label}>Exchange Rate</Text>
      <Text style={styles.value}>
        1 {fromCurrency} = {rate.toFixed(4)} {toCurrency}
      </Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>Fee</Text>
      <Text style={[styles.value, { color: "#10B981" }]}>0% (No fee)</Text>
    </View>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#F9FAFB",
    borderRadius: 12,
    padding: 16,
    marginTop: 20,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    color: "#6B7280",
    fontSize: 14,
  },
  value: {
    color: "#111827",
    fontWeight: "600",
    fontSize: 14,
  },
});

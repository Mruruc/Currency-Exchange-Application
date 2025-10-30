import { Transaction } from "@/types";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const TopupTransactionCard: React.FC<{ transaction: Transaction }> = ({
  transaction,
}) => {
  const { accountTo, amountTo, createdAt } = transaction;

  const currency = accountTo?.currency;
  const formattedDate = new Date(createdAt).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <View style={styles.card}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconText}>{currency?.symbol || "zł"}</Text>
      </View>
      
      <View style={styles.infoContainer}>
        <View style={styles.row}>
          <Text style={styles.title}>Top-up</Text>
          <Text style={styles.timestamp}>{formattedDate}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.subtitle} numberOfLines={1}>
            {currency?.code} account ({currency?.symbol})
          </Text>
          <Text style={styles.amountPositive}>
            +{amountTo?.toFixed(2)} {currency?.symbol}
          </Text>
        </View>
      </View>
    </View>
  );
};

export default TopupTransactionCard;

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginVertical: 6,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    backgroundColor: "#DCFCE7",
  },
  iconText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#16A34A",
  },
  infoContainer: {
    flex: 1,
    flexDirection: "column",
    justifyContent: "center",
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  timestamp: {
    fontSize: 13,
    color: "#6B7280",
  },
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    flex: 1,
    marginRight: 8,
  },
  amountPositive: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16A34A",
  },
});

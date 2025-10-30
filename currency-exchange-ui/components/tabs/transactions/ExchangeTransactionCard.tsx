import { Transaction } from "@/types";
import { ArrowRight } from "lucide-react-native";
import React from "react";
import { StyleSheet, Text, View } from "react-native";

const ExchangeTransactionCard: React.FC<{ transaction: Transaction }> = ({
  transaction,
}) => {
  const { accountFrom, accountTo, amountFrom, amountTo, rate, createdAt } =
    transaction;

  const from = accountFrom?.currency;
  const to = accountTo?.currency;

  const formattedDate = new Date(createdAt).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <View style={styles.card}>
      {/* Left Icon */}
      <View style={styles.iconCircle}>
        <Text style={styles.iconText}>⇄</Text>
      </View>

      {/* Right Info */}
      <View style={styles.infoContainer}>
        {/* Top Row */}
        <View style={styles.row}>
          <Text style={styles.title}>
            {from?.code} <ArrowRight size={14} color="#6B7280" /> {to?.code}
          </Text>
          <Text style={styles.timestamp}>{formattedDate}</Text>
        </View>

        {/* Bottom Row */}
        <View style={styles.row}>
          <Text style={styles.subtitle} numberOfLines={1}>
            {from?.name} ({from?.symbol}) → {to?.name} ({to?.symbol})
          </Text>
          <View style={styles.amountColumn}>
            <Text style={styles.amountNegative}>
              -{amountFrom?.toFixed(2)} {from?.symbol}
            </Text>
            <Text style={styles.amountPositive}>
              +{amountTo?.toFixed(2)} {to?.symbol}
            </Text>
          </View>
        </View>

        {/* Rate Row */}
        <Text style={styles.detail}>
          Rate: 1 {from?.code} = {rate?.toFixed(4)} {to?.code}
        </Text>
      </View>
    </View>
  );
};

export default ExchangeTransactionCard;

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
    shadowOpacity: 0.08,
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
    backgroundColor: "#DBEAFE",
  },
  iconText: {
    fontSize: 22,
    color: "#2563EB",
    fontWeight: "700",
  },
  infoContainer: {
    flex: 1,
    flexDirection: "column",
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
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    flex: 1,
    marginRight: 8,
  },
  detail: {
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
  timestamp: {
    fontSize: 13,
    color: "#9CA3AF",
  },
  amountColumn: {
    alignItems: "flex-end",
  },
  amountPositive: {
    fontSize: 16,
    fontWeight: "700",
    color: "#16A34A",
  },
  amountNegative: {
    fontSize: 14,
    fontWeight: "600",
    color: "#EF4444",
  },
});

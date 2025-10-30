import { Account } from "@/types";
import { TrendingUp } from "lucide-react-native";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

interface Props {
  account: Account;
  onPress?: () => void;
}

const AccountCard = ({ account, onPress }: Props) => {
  const { balance, currency } = account;
  const isPLN = currency.code === "PLN";
  const [pressed, setPressed] = useState(false);

  return (
    <Pressable
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      onPress={onPress}
      android_ripple={{ color: "rgba(79,70,229,0.1)", borderless: false }}
      style={[
        styles.card,
        isPLN ? styles.cardPrimary : styles.cardDefault,
        pressed && { transform: [{ scale: 0.96 }] },
      ]}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.currencyGroup}>
          <View
            style={[
              styles.currencyBadge,
              isPLN ? styles.badgePrimary : styles.badgeMuted,
            ]}>
            <Text
              style={[
                styles.badgeText,
                isPLN ? styles.badgeTextPrimary : styles.badgeTextMuted,
              ]}>
              {currency.code.substring(0, 2)}
            </Text>
          </View>
          <Text style={styles.currencyLabel}>{currency.code}</Text>
        </View>

        {isPLN && (
          <View style={styles.trendIcon}>
            <TrendingUp size={14} color="#16a34a" />
          </View>
        )}
      </View>

      {/* Balance Section */}
      <View>
        <Text style={styles.amount}>
          {balance.toLocaleString("pl-PL", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
          })}
        </Text>
        <Text style={styles.symbol}>
          {currency.symbol} {currency.code}
        </Text>
      </View>
    </Pressable>
  );
};

export default AccountCard;

const styles = StyleSheet.create({
  // Base card layout
  card: {
    width: 150,
    borderRadius: 16,
    padding: 16,
    margin: 6,
    overflow: "hidden",
  },

  // Default currency cards
  cardDefault: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },

  // PLN main account card
  cardPrimary: {
    backgroundColor: "#eef2ff",
    borderWidth: 1.4,
    borderColor: "#4f46e5",
    shadowColor: "#4f46e5",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 6, // soft glow for Android
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  currencyGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  currencyBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  badgePrimary: {
    backgroundColor: "#4f46e5",
  },
  badgeMuted: {
    backgroundColor: "#f3f4f6",
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "700",
  },
  badgeTextPrimary: {
    color: "#ffffff",
  },
  badgeTextMuted: {
    color: "#6b7280",
  },
  currencyLabel: {
    fontSize: 13,
    color: "#374151",
    fontWeight: "500",
  },
  trendIcon: {
    backgroundColor: "rgba(22,163,74,0.1)",
    borderRadius: 8,
    padding: 3,
  },

  // Balance Section
  amount: {
    fontSize: 21,
    fontWeight: "700",
    color: "#111827",
  },
  symbol: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 2,
  },
});

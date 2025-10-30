import { ProcessedRate } from "@/api/rates.api";
import { LinearGradient } from "expo-linear-gradient";
import { TrendingDown, TrendingUp } from "lucide-react-native";
import React from "react";
import { Animated, StyleSheet, Text, View } from "react-native";

interface RateCardProps {
  item: ProcessedRate;
  fadeAnim: Animated.Value;
  index: number;
}

const RateCard = ({ item, fadeAnim }: RateCardProps) => {
  const translateY = fadeAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [20, 0],
  });

  const isUp = item.trend === "up";
  const isDown = item.trend === "down";

  return (
    <Animated.View
      style={[styles.card, { opacity: fadeAnim, transform: [{ translateY }] }]}
      key={item.currency}>
      <View style={styles.rowBetween}>
        <View style={styles.row}>
          <LinearGradient
            colors={["#6D5FFD", "#8A7CFF"]}
            style={styles.iconCircle}>
            <Text style={styles.iconText}>{item.currency.substring(0, 2)}</Text>
          </LinearGradient>

          <View>
            <Text style={styles.currency}>{item.currency}</Text>
            <Text style={styles.currencyName} numberOfLines={1}>
              {item.name}
            </Text>
          </View>
        </View>

        <View style={{ alignItems: "flex-end" }}>
          <Text style={styles.rate}>{item.rate.toFixed(4)}</Text>
          <Text style={styles.rateSub}>PLN per 1 {item.currency}</Text>

          {item.trend !== "stable" && (
            <View
              style={[
                styles.trendBadge,
                isUp ? styles.trendUp : styles.trendDown,
              ]}>
              {isUp ? (
                <TrendingUp size={16} color="#22C55E" />
              ) : (
                <TrendingDown size={16} color="#EF4444" />
              )}
              <Text
                style={[
                  styles.trendText,
                  isUp ? styles.trendUpText : styles.trendDownText,
                ]}>
                {Math.abs(item.change)}%
              </Text>
            </View>
          )}
        </View>
      </View>
    </Animated.View>
  );
};

export default RateCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  row: { flexDirection: "row", alignItems: "center" },
  iconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  iconText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  currency: {
    fontWeight: "600",
    fontSize: 16,
    color: "#111827",
  },
  currencyName: {
    fontSize: 13,
    color: "#6B7280",
    maxWidth: 100,
  },
  rate: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  rateSub: {
    fontSize: 11,
    color: "#6B7280",
  },
  trendBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 12,
    marginTop: 4,
  },
  trendUp: { backgroundColor: "rgba(34, 197, 94, 0.1)" },
  trendDown: { backgroundColor: "rgba(239, 68, 68, 0.1)" },
  trendText: { fontSize: 13, fontWeight: "600", marginLeft: 4 },
  trendUpText: { color: "#22C55E" },
  trendDownText: { color: "#EF4444" },
});

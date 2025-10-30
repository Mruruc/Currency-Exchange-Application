import { useAccounts } from "@/hooks/useAccounts";
import { useRates } from "@/hooks/useRates";
import { calculateTotalInPLN, formatCurrency } from "@/utils/currencyUtils";
import { LinearGradient } from "expo-linear-gradient";
import { useMemo, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import TopUpDialog from "./TopUpDialog";

const TotalBalanceCard = () => {
  const { topUp: onTopUp, accounts } = useAccounts();
  const { rateMap } = useRates();
  const [isDialogVisible, setIsDialogVisible] = useState(false);

  const total = useMemo(
    () => calculateTotalInPLN(accounts, rateMap),
    [accounts, rateMap]
  );

  return (
    <>
      <LinearGradient colors={["#4f46e5", "#6366f1"]} style={styles.card}>
        <View style={styles.row}>
          <View>
            <Text style={styles.label}>Total Balance (PLN)</Text>
            <Text style={styles.amount}>{formatCurrency(total, "zł")}</Text>
            <Text style={styles.note}>All balances converted to PLN</Text>
          </View>

          <Text
            style={styles.topUpButton}
            onPress={() => setIsDialogVisible(true)}>
            + Top Up PLN
          </Text>
        </View>
      </LinearGradient>

      <TopUpDialog
        visible={isDialogVisible}
        onClose={() => setIsDialogVisible(false)}
        onTopUp={onTopUp}
      />
    </>
  );
};

export default TotalBalanceCard;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  label: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
    marginBottom: 2,
  },
  amount: {
    color: "white",
    fontSize: 32,
    fontWeight: "bold",
    marginVertical: 4,
  },
  note: {
    color: "rgba(255,255,255,0.6)",
    fontSize: 12,
  },
  topUpButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    borderColor: "rgba(255,255,255,0.3)",
    borderWidth: 1,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    color: "white",
    fontWeight: "600",
    overflow: "hidden",
  },
});

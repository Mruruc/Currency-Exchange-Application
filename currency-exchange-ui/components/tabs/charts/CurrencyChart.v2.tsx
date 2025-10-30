import LoadingView from "@/components/common/LoadingView";
import useExchangeRatesCharts, {
  Currency,
  Period,
} from "@/hooks/useExchangeRatesCharts";
import { Picker } from "@react-native-picker/picker";
import { TrendingDown, TrendingUp } from "lucide-react-native";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import "react-native-gesture-handler";
import InteractiveRateChart from "./InteractiveRateChart";

interface CurrencyChartProps {
  currencies: Currency[];
}

const CurrencyChart = ({ currencies = ["EUR", "USD"] }: CurrencyChartProps) => {
  const [currency, setCurrency] = useState<Currency>("EUR");
  const [period, setPeriod] = useState<Period>("1M");

  const { data: queryData, isLoading } = useExchangeRatesCharts(
    currency,
    period
  );

  const data = queryData?.data || [];
  const currentRate = queryData?.currentRate || null;
  const rateChange = queryData?.rateChange || null;

  const periods: Period[] = ["1W", "1M", "6M", "1Y"];
  // const currencies: Currency[] = ["EUR", "USD"];

  const chartData = data.map((d) => ({
    x: new Date(d.x).getTime(),
    rate: d.y,
  }));

  if (isLoading) {
    return <LoadingView message="Loading chart data..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View style={styles.rateInfo}>
            <View style={styles.rateDisplay}>
              <Text style={styles.rateText}>
                {isLoading ? "..." : currentRate?.toFixed(4)}
              </Text>
              <Text style={styles.plnText}>PLN</Text>
            </View>
            {rateChange !== null && !isLoading && (
              <View style={styles.rateChangeContainer}>
                {rateChange >= 0 ? (
                  <TrendingUp size={16} color="#10B981" />
                ) : (
                  <TrendingDown size={16} color="#EF4444" />
                )}
                <Text
                  style={[
                    styles.rateChangeText,
                    rateChange >= 0
                      ? styles.rateChangeUp
                      : styles.rateChangeDown,
                  ]}>
                  {rateChange >= 0 ? "+" : ""}
                  {rateChange.toFixed(2)}%
                </Text>
                <Text style={styles.periodText}>{period}</Text>
              </View>
            )}
          </View>

          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={currency}
              onValueChange={(itemValue) => setCurrency(itemValue as Currency)}
              style={styles.picker}
              dropdownIconColor="#111827">
              {currencies.map((curr) => (
                <Picker.Item key={curr} label={curr} value={curr} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.chartContainer}>
          {!isLoading && chartData.length > 0 && (
            <InteractiveRateChart chartData={chartData} />
          )}
        </View>

        <View style={styles.periodButtons}>
          {periods.map((p) => (
            <TouchableOpacity
              key={p}
              style={[
                styles.buttonBase,
                period === p ? styles.defaultButton : styles.secondaryButton,
              ]}
              onPress={() => setPeriod(p)}>
              <Text
                style={
                  period === p ? styles.defaultText : styles.secondaryText
                }>
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </View>
  );
};

export default CurrencyChart;

const styles = StyleSheet.create({
  pageContainer: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  container: {
    flex: 1,
    padding: 16,
  },
  card: {
    padding: 16,
    gap: 24,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 16,
  },
  rateInfo: {
    gap: 4,
  },
  rateDisplay: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: 8,
  },
  rateText: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#111827",
  },
  plnText: {
    fontSize: 20,
    color: "#6B7280",
  },
  rateChangeContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  rateChangeText: {
    fontSize: 14,
    fontWeight: "600",
  },
  rateChangeUp: {
    color: "#10B981",
  },
  rateChangeDown: {
    color: "#EF4444",
  },
  periodText: {
    fontSize: 14,
    color: "#6B7280",
    marginLeft: 4,
  },
  currencyButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  chartContainer: {
    height: 350,
    width: "100%",
    backgroundColor: "#F9FAFB",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  periodButtons: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
  },
  buttonBase: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    minWidth: 70,
    alignItems: "center",
    justifyContent: "center",
  },
  defaultButton: {
    backgroundColor: "#3B82F6",
  },
  secondaryButton: {
    backgroundColor: "#F3F4F6",
  },
  defaultText: {
    color: "#FFFFFF",
    fontWeight: "600",
  },
  secondaryText: {
    color: "#374151",
    fontWeight: "600",
  },

  pickerContainer: {
    backgroundColor: "#F3F4F6",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    justifyContent: "center",
    width: 110,
  },
  picker: {
    width: "100%",
    height: 50,
    color: "#111827",
  },
});

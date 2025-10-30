import { Currency } from "@/hooks/useExchangeRatesCharts";
import { StyleSheet } from "react-native";
import CurrencyChart from "../tabs/charts/CurrencyChart.v2";

const HistoricalRatesChart = (code: Currency) => {
  return <CurrencyChart currencies={[code]} />;
};
export default HistoricalRatesChart;
const styles = StyleSheet.create({});

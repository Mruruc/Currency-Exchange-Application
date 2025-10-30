import { useTransactions } from "@/hooks/useTransactions";
import { StyleSheet, View } from "react-native";
import TransactionList from "./transactions/TransactionList";

const HistoryTab = () => {
  const { transactions } = useTransactions();

  return (
    <View style={styles.container}>
      <TransactionList transactions={transactions} />
    </View>
  );
};

export default HistoryTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },
});

import { Transaction } from "@/types";
import React from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import EmptyState from "./EmptyState";
import ExchangeTransactionCard from "./ExchangeTransactionCard";
import TopupTransactionCard from "./TopupTransactionCard";

interface TransactionListProps {
  transactions: Transaction[];
}

const TransactionList = ({ transactions }: TransactionListProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Transaction History</Text>
        <Text style={styles.subtitle}>Your recent top-ups and exchanges</Text>
      </View>

      {transactions.length > 0 ? (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}>
          {transactions.map((item) => {
            return item.type === "TOPUP" ? (
              <TopupTransactionCard transaction={item} key={item.id} />
            ) : (
              <ExchangeTransactionCard transaction={item} key={item.id} />
            );
          })}
        </ScrollView>
      ) : (
        <EmptyState />
      )}
    </View>
  );
};

export default TransactionList;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  header: {
    marginBottom: 12,
  },
  title: {
    fontSize: 20,
    fontWeight: "600",
    color: "#111",
  },
  subtitle: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 16,
  },
});

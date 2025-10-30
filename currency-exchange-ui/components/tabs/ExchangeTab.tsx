import { useAccounts } from "@/hooks/useAccounts";
import { useExchange } from "@/hooks/useExchange";
import useExchangeLogic from "@/hooks/useExchangeLogic";
import { useRates } from "@/hooks/useRates";
import React, { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import CustomAlert from "../common/CustomAlert";
import ExchangeHeader from "./exchange/ExchangeHeader";
import ExchangeInput from "./exchange/ExchangeInput";
import { ExchangeSummary } from "./exchange/ExchangeSummary";
import { SwapButton } from "./exchange/SwapButton";

type AlertState = {
  message: string;
  type: "success" | "error";
} | null;

const ExchangeTab = () => {
  const [alert, setAlert] = useState<AlertState>(null);
  const { accounts } = useAccounts();
  const { rateMap: exchangeRates } = useRates();
  const { isExchanging, exchangeAsync } = useExchange();

  const {
    fromCurrency,
    toCurrency,
    amount,
    setAmount,
    setFromCurrency,
    setToCurrency,
    fromBalance,
    calculateExchange,
    currentRate,
    swapCurrencies,
    isValidSetup,
  } = useExchangeLogic({ accounts, exchangeRates });

  const handleExchange = () => {
    setAlert(null);

    const num = parseFloat(amount);
    if (!num || num <= 0) {
      return setAlert({ message: "Enter valid amount", type: "error" });
    }
    if (num > fromBalance) {
      return setAlert({ message: "Insufficient balance", type: "error" });
    }

    const fromAccount = accounts.find((a) => a.currency.code === fromCurrency);
    const toAccount = accounts.find((a) => a.currency.code === toCurrency);

    if (!fromAccount || !toAccount) {
      return setAlert({
        message: "Could not find accounts for this exchange.",
        type: "error",
      });
    }

    if (!currentRate || currentRate <= 0) {
      return setAlert({ message: "Invalid exchange rate.", type: "error" });
    }

    exchangeAsync({
      fromAccountId: fromAccount.id,
      toAccountId: toAccount.id,
      amount: num,
      rate: currentRate,
    })
      .then(() => {
        setAlert({
          message: `Exchanged ${num.toFixed(
            2
          )} ${fromCurrency} → ${calculateExchange.toFixed(2)} ${toCurrency}`,
          type: "success",
        });
        setAmount("");
      })
      .catch(() => {
        setAlert({
          message: "Unsuccessful",
          type: "error",
        });
      });
  };

  if (!isValidSetup) {
    return (
      <View style={styles.messageContainer}>
        <Text style={styles.messageText}>
          You need at least one PLN account and one other currency account to
          use the exchange.
        </Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <ExchangeHeader />

      <View style={styles.card}>
        {alert && <CustomAlert {...alert} onClose={() => setAlert(null)} />}

        <Text style={styles.title}>Exchange Currency</Text>
        <Text style={styles.subText}>Only PLN pairs supported</Text>

        <ExchangeInput
          label="You Send"
          amount={amount}
          onAmountChange={setAmount}
          currency={fromCurrency ?? ""}
          currencies={accounts.map((a) => a.currency.code)}
          onCurrencyChange={setFromCurrency}
          balanceText={`Available: ${fromBalance.toFixed(2)} ${fromCurrency}`}
        />

        <SwapButton
          onPress={swapCurrencies}
          disabled={fromCurrency !== "PLN" && toCurrency !== "PLN"}
        />

        <ExchangeInput
          label="You Receive"
          amount={calculateExchange.toFixed(2)}
          editable={false}
          currency={toCurrency ?? ""}
          currencies={accounts.map((a) => a.currency.code)}
          onCurrencyChange={setToCurrency}
        />

        <TouchableOpacity
          style={styles.exchangeButton}
          onPress={handleExchange}>
          <Text style={styles.exchangeText}>Exchange Now</Text>
        </TouchableOpacity>

        <ExchangeSummary
          fromCurrency={fromCurrency ?? ""}
          toCurrency={toCurrency ?? ""}
          rate={currentRate}
        />
      </View>
    </ScrollView>
  );
};

export default ExchangeTab;
const styles = StyleSheet.create({
  content: { padding: 16, backgroundColor: "#F4F6FA", flexGrow: 1 },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    marginTop: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  title: { fontSize: 18, fontWeight: "700", color: "#111827" },
  subText: { color: "#6B7280", fontSize: 13, marginBottom: 16 },
  exchangeButton: {
    backgroundColor: "#6D5FFD",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 24,
    alignItems: "center",
  },
  exchangeText: { color: "#FFFFFF", fontSize: 16, fontWeight: "700" },
  messageContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  messageText: { textAlign: "center", fontSize: 16, color: "#6B7280" },
});

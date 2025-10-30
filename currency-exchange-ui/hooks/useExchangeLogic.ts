import { Account } from "@/types";
import { useEffect, useMemo, useState } from "react";

export interface ExchangeLogicProps {
  accounts: Account[];
  exchangeRates: Record<string, number>;
}

const useExchangeLogic = ({ accounts, exchangeRates }: ExchangeLogicProps) => {
  const [fromCurrency, setFromCurrency] = useState<string | undefined>();
  const [toCurrency, setToCurrency] = useState<string | undefined>();
  const [amount, setAmount] = useState<string>("");

  useEffect(() => {
    const plnAccount = accounts.find((a) => a.currency.code === "PLN");
    const otherAccount = accounts.find((a) => a.currency.code !== "PLN");

    setFromCurrency(plnAccount?.currency.code);
    setToCurrency(otherAccount?.currency.code);
  }, [accounts]);

  const calculateExchange = useMemo(() => {
    const numAmount = parseFloat(amount);
    if (!numAmount || !fromCurrency || !toCurrency) return 0;

    if (fromCurrency === "PLN")
      return numAmount / (exchangeRates[toCurrency] ?? 1);
    if (toCurrency === "PLN")
      return numAmount * (exchangeRates[fromCurrency] ?? 1);

    return 0;
  }, [amount, fromCurrency, toCurrency, exchangeRates]);

  const currentRate = useMemo(() => {
    if (!fromCurrency || !toCurrency) return 0;
    if (fromCurrency === "PLN") return 1 / (exchangeRates[toCurrency] ?? 1);
    return exchangeRates[fromCurrency] ?? 0;
  }, [fromCurrency, toCurrency, exchangeRates]);

  const swapCurrencies = () => {
    if (!fromCurrency || !toCurrency) return;
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const fromBalance =
    accounts.find((a) => a.currency.code === fromCurrency)?.balance ?? 0;

  const isValidSetup = useMemo(() => {
    const plnAccount = accounts.some((a) => a.currency.code === "PLN");
    const otherAccount = accounts.some((a) => a.currency.code !== "PLN");
    return plnAccount && otherAccount;
  }, [accounts]);

  return {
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
  };
};

export default useExchangeLogic;

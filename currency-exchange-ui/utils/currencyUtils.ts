import { Account } from "@/types";

export const formatCurrency = (amount: number, symbol: string = "") =>
  `${amount.toLocaleString("pl-PL", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })} ${symbol}`;

/**
 * Calculates the total balance of all accounts in PLN.
 *
 * @param accounts - The user's list of accounts.
 * @param rateMap - A key-value map of exchange rates, e.g., { "USD": 4.05, "PLN": 1 }
 * @returns The total value of all accounts converted to PLN.
 */
export function calculateTotalInPLN(
  accounts: Account[] = [],
  rateMap: Record<string, number>
): number {
  if (!accounts || !rateMap) {
    return 0;
  }

  return accounts.reduce((total, acc) => {
    const rate = rateMap[acc.currency.code];
    if (rate) {
      return total + acc.balance * rate;
    }
    return total;
  }, 0);
}

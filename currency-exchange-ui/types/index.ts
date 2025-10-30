export interface Currency {
  code: string;
  name: string;
  symbol: string;
}

export interface Account {
  id: string;
  userId?: string;
  currency: Currency;
  balance: number;
  createdAt?: string;
}

export type TransactionType = "TOPUP" | "EXCHANGE";

export type Transaction = {
  id: string;
  type: TransactionType;
  accountFrom?: Account | null;
  accountTo?: Account | null;
  amountFrom?: number | null;
  amountTo?: number | null;
  rate?: number | null;
  fee: number;
  createdAt: string;
};

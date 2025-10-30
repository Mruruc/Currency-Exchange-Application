import { fetchTransactionsApi } from "@/api/transaction.api";
import { useAuth } from "@/context/AuthContext";
import { Transaction } from "@/types";
import { useQuery } from "@tanstack/react-query";

export const TRANSACTIONS_QUERY_KEY = ["transactions"];

export const useTransactions = (accountId: string = "") => {
  const { getAccessToken } = useAuth();

  const transactionsQuery = useQuery<Transaction[], Error>({
    queryKey: TRANSACTIONS_QUERY_KEY,
    queryFn: async () => {
      const token = await getAccessToken();
      if (!token) throw new Error("Missing access token");
      return fetchTransactionsApi(token,accountId);
    },
    staleTime: 1000 * 60 * 1,
    gcTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });

  return {
    transactions: transactionsQuery.data ?? [],
    isLoading: transactionsQuery.isLoading,
    error: transactionsQuery.error,
    refetch: transactionsQuery.refetch,
  };
};

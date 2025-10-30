import { exchangeApi } from "@/api/exchange.api";
import { useAuth } from "@/context/AuthContext";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ACCOUNTS_QUERY_KEY } from "./useAccounts";

interface ExchangePayload {
  fromAccountId: string;
  toAccountId: string;
  amount: number;
  rate: number;
}

export const useExchange = () => {
  const { getAccessToken } = useAuth();
  const queryClient = useQueryClient();

  const exchangeMutation = useMutation({
    mutationFn: async (payload: ExchangePayload) => {
      const token = await getAccessToken();
      if (!token) throw new Error("Missing access token");

      return exchangeApi(token, payload);
    },

    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
    },
  });

  return {
    exchange: exchangeMutation.mutate,
    exchangeAsync: exchangeMutation.mutateAsync,
    isExchanging: exchangeMutation.isPending,
    exchangeError: exchangeMutation.error,
  };
};

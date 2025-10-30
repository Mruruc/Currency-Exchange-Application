import { addAccountApi, fetchAccountsApi, topUpApi } from "@/api/accounts.api";
import { useAuth } from "@/context/AuthContext";
import { Account } from "@/types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const ACCOUNTS_QUERY_KEY = ["accounts"];

export const useAccounts = () => {
  const { getAccessToken } = useAuth();
  const queryClient = useQueryClient();

  const accountsQuery = useQuery<Account[], Error>({
    queryKey: ACCOUNTS_QUERY_KEY,
    queryFn: async () => {
      const token = await getAccessToken();
      if (!token) throw new Error("Missing access token");
      return fetchAccountsApi(token);
    },
    staleTime: 1000 * 60 * 2, // 2 minutes - tune as needed
    gcTime: 1000 * 60 * 10, // 10 minutes
    retry: 1,
    refetchOnWindowFocus: false,
  });

  const addAccountMutation = useMutation({
    mutationFn: async (currencyCode: string) => {
      const token = await getAccessToken();
      if (!token) throw new Error("Missing access token");
      return addAccountApi(token, currencyCode);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
    },
  });

  const topUpMutation = useMutation({
    mutationFn: async (amount: number) => {
      const token = await getAccessToken();
      if (!token) throw new Error("Missing access token");
      return topUpApi(token, amount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ACCOUNTS_QUERY_KEY });
    },
  });

  return {
    accounts: accountsQuery.data || [],
    isLoading: accountsQuery.isLoading,
    error: accountsQuery.error,

    addAccount: addAccountMutation.mutate,
    isAddingAccount: addAccountMutation.isPending,
    addAccountError: addAccountMutation.error,

    topUp: topUpMutation.mutate,
    isToppingUp: topUpMutation.isPending,
    topUpError: topUpMutation.error,
  };
};

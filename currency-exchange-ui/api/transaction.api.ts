import { Transaction } from "@/types";
import { createAxios } from "./client";

const axios = createAxios();

export async function fetchTransactionsApi(
  token: string,
  accountId = ""
): Promise<Transaction[]> {
  const URI = accountId.trim()
    ? `/transactions/by-account/${accountId}`
    : `/transactions`;
  const res = await axios.get(URI, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

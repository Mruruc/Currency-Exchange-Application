import { Account } from "@/types";
import { createAxios } from "./client";

const axios = createAxios();

export async function fetchAccountsApi(token: string): Promise<Account[]> {
  const res = await axios.get("/accounts", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

export async function addAccountApi(token: string, code: string) {
  const res = await axios.post(
    "/accounts",
    { code },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
}

export async function topUpApi(token: string, amount: number) {
  const res = await axios.post("/accounts/topup", amount, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

import { createAxios } from "./client";

const axios = createAxios();

export async function exchangeApi(
  token: string,
  payload: {
    fromAccountId: string;
    toAccountId: string;
    amount: number;
    rate: number;
  }
) {
  const res = await axios.post("/exchange", payload, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return res.data;
}

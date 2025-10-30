import axios from "axios";

export const API_BASE = "http://10.0.2.2:8080/api/v1";

export const createAxios = (opts?: { baseURL?: string }) =>
  axios.create({
    baseURL: opts?.baseURL ?? API_BASE,
    headers: {
      "Content-Type": "application/json",
    },
  });

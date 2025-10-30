import { SUPPORTED_CURRENCIES } from "@/config/currencies";
import axios from "axios";

export interface ProcessedRate {
  currency: string;
  name: string;
  rate: number;
  change: number;
  trend: "up" | "down" | "stable";
}

export interface RateApiResponse {
  ratesWithTrend: ProcessedRate[];
  rateMap: Record<string, number>;
}

interface NbpRate {
  currency: string;
  code: string;
  mid: number;
}

interface NbpTable {
  table: string;
  no: string;
  effectiveDate: string;
  rates: NbpRate[];
}

const nbpAxios = axios.create({
  baseURL: "https://api.nbp.pl/api/",
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Fetches the last two exchange rate tables from NBP
 * and processes them to create:
 * 1. A simple key-value map of { "USD": 4.05, ... } for SUPPORTED currencies
 * 2. A detailed list with trend data (up, down, stable) for ALL currencies
 *
 */
export async function fetchRatesAndTrendsApi(): Promise<RateApiResponse> {
  const [currentData, previousData] = await _fetchRawNbpData();

  const processedData = _processNbpData(currentData, previousData);

  return processedData;
}

async function _fetchRawNbpData(): Promise<[NbpTable, NbpTable]> {
  const response = await nbpAxios.get<[NbpTable, NbpTable]>(
    "/exchangerates/tables/A/last/2/?format=json"
  );
  // response.data will be an array: [currentData, previousData]
  return response.data;
}

const supportedCodes = new Set(
  SUPPORTED_CURRENCIES.map((currency) => currency.code).filter(
    (code) => code !== "PLN"
  )
);

function _processNbpData(
  currentData: NbpTable,
  previousData: NbpTable
): RateApiResponse {
  const currentRates = new Map<string, { mid: number; currency: string }>();
  for (const rate of currentData.rates) {
    currentRates.set(rate.code, { mid: rate.mid, currency: rate.currency });
  }

  const previousRates = new Map<string, { mid: number }>();
  for (const rate of previousData.rates) {
    previousRates.set(rate.code, { mid: rate.mid });
  }

  const ratesWithTrend: ProcessedRate[] = [];
  const rateMap: Record<string, number> = { PLN: 1 };

  for (const [code, currentRateData] of currentRates.entries()) {
    const currentRate = currentRateData.mid;
    const previousRateData = previousRates.get(code);
    const currencyName = currentRateData.currency;

    if (supportedCodes.has(code)) {
      rateMap[code] = currentRate;
    }

    if (previousRateData) {
      const previousRate = previousRateData.mid;
      const changeValue = currentRate - previousRate;
      const percentChange =
        previousRate !== 0 ? (changeValue / previousRate) * 100 : 0;

      let trend: "up" | "down" | "stable";
      if (changeValue > 0) {
        trend = "up";
      } else if (changeValue < 0) {
        trend = "down";
      } else {
        trend = "stable";
      }

      ratesWithTrend.push({
        currency: code,
        name: currencyName,
        rate: currentRate,
        change: parseFloat(percentChange.toFixed(2)),
        trend: trend,
      });
    } else {
      ratesWithTrend.push({
        currency: code,
        name: currencyName,
        rate: currentRate,
        change: 0,
        trend: "stable",
      });
    }
  }

  return { ratesWithTrend, rateMap };
}

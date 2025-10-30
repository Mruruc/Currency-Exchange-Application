import { useQuery } from "@tanstack/react-query";

export type Period = "1W" | "1M" | "6M" | "1Y";
export type Currency = "EUR" | "USD";

interface RateData {
  effectiveDate: string;
  mid: number;
}

interface ChartDataPoint {
  x: Date;
  y: number;
}

interface CurrencyDataResult {
  data: ChartDataPoint[];
  currentRate: number | null;
  rateChange: number | null;
}

const getDateRange = (period: Period) => {
  const endDate = new Date();
  const startDate = new Date();

  switch (period) {
    case "1W":
      startDate.setDate(endDate.getDate() - 7);
      break;
    case "1M":
      startDate.setMonth(endDate.getMonth() - 1);
      break;
    case "6M":
      startDate.setMonth(endDate.getMonth() - 6);
      break;
    case "1Y":
      startDate.setFullYear(endDate.getFullYear() - 1);
      break;
  }

  return {
    start: startDate.toISOString().split("T")[0],
    end: endDate.toISOString().split("T")[0],
  };
};

const fetchCurrencyData = async (
  currency: Currency,
  period: Period
): Promise<CurrencyDataResult> => {
  const { start, end } = getDateRange(period);
  const response = await fetch(
    `https://api.nbp.pl/api/exchangerates/rates/a/${currency}/${start}/${end}/?format=json`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch currency data");
  }

  const result = await response.json();
  const rates: RateData[] = result.rates;

  const chartData: ChartDataPoint[] = rates.map((rate) => ({
    x: new Date(rate.effectiveDate),
    y: rate.mid,
  }));

  let currentRate: number | null = null;
  let rateChange: number | null = null;

  if (rates.length > 0) {
    const latest = rates[rates.length - 1].mid;
    const first = rates[0].mid;
    currentRate = latest;
    rateChange = ((latest - first) / first) * 100;
  }

  return {
    data: chartData,
    currentRate,
    rateChange,
  };
};

const useExchangeRatesCharts = (currency: Currency, period: Period) => {
  return useQuery({
    queryKey: ["currencyData", currency, period],
    queryFn: () => fetchCurrencyData(currency, period),
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export default useExchangeRatesCharts;

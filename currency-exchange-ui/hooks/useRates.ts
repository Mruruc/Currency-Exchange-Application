import {
  fetchRatesAndTrendsApi,
  ProcessedRate,
  RateApiResponse,
} from "@/api/rates.api";
import { useQuery } from "@tanstack/react-query";

export const RATES_QUERY_KEY = ["nbpRates"];

const EMPTY_RATES_LIST: ProcessedRate[] = [];
const DEFAULT_RATE_MAP: Record<string, number> = { PLN: 1 };

export const useRates = () => {
  const { data, isLoading, error, refetch } = useQuery<RateApiResponse, Error>({
    queryKey: RATES_QUERY_KEY,
    queryFn: fetchRatesAndTrendsApi,
    staleTime: 1000 * 60 * 60,
    gcTime: 1000 * 60 * 60 * 2,
    refetchOnWindowFocus: false,
  });

  return {
    ratesWithTrend: data?.ratesWithTrend ?? EMPTY_RATES_LIST,
    rateMap: data?.rateMap ?? DEFAULT_RATE_MAP,
    isLoading,
    error,
    refetch,
  };
};

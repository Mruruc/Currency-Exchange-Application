import ErrorView from "@/components/common/ErrorView";
import LoadingView from "@/components/common/LoadingView";
import { useRates } from "@/hooks/useRates";
import React, { useEffect, useRef } from "react";
import { Animated, ScrollView, StyleSheet, Text, View } from "react-native";
import RateCard from "./rates/RateCard";

const RatesTab = () => {
  const { ratesWithTrend: rates, isLoading, error, refetch } = useRates();
  
  const animationValues = useRef<Animated.Value[]>([]);

  useEffect(() => {
    if (rates.length === 0) return;

    animationValues.current = rates.map(() => new Animated.Value(0));
    const anims = animationValues.current.map((anim, i) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 400,
        delay: i * 100,
        useNativeDriver: true,
      })
    );

    Animated.stagger(80, anims).start();
  }, [rates]);

  if (isLoading) return <LoadingView message="Fetching exchange rates..." />;
  if (error)
    return <ErrorView message="Failed to load rates." onRetry={refetch} />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Current Exchange Rates</Text>
          <Text style={styles.headerSubtitle}>Base: Polish Złoty (PLN)</Text>
        </View>

        <View style={styles.updatedBadge}>
          <Text style={styles.updatedText}>
            Updated: {new Date().toLocaleTimeString("pl-PL")}
          </Text>
        </View>
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}>
        {rates.map((item, index) => (
          <RateCard
            key={`${item.currency}-${index}`}
            item={item}
            fadeAnim={animationValues.current[index] ?? new Animated.Value(1)}
            index={index}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export default RatesTab;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
    padding: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  headerSubtitle: {
    color: "#6B7280",
    fontSize: 13,
  },
  updatedBadge: {
    backgroundColor: "#E5E7EB",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 20,
  },
  updatedText: {
    fontSize: 12,
    color: "#6B7280",
  },
});

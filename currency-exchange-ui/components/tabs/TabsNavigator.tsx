import { ArrowUpDown, Clock, LineChart, TrendingUp } from "lucide-react-native";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ChartsTab from "./ChartsTab";
import ExchangeTab from "./ExchangeTab";
import HistoryTab from "./HistoryTab";
import RatesTab from "./RatesTab";

const TabsNavigator = () => {
  const [active, setActive] = useState("exchange");

  const renderTab = () => {
    switch (active) {
      case "exchange":
        return <ExchangeTab />;
      case "rates":
        return <RatesTab />;
      case "history":
        return <HistoryTab />;
      case "charts":
        return <ChartsTab />;
    }
  };

  const tabs = [
    { key: "exchange", label: "Exchange", icon: ArrowUpDown },
    { key: "rates", label: "Rates", icon: TrendingUp },
    { key: "history", label: "History", icon: Clock },
    { key: "charts", label: "Charts", icon: LineChart },
  ];

  return (
    <View>
      <View style={styles.tabRow}>
        {tabs.map(({ key, label, icon: Icon }) => (
          <Pressable
            key={key}
            style={[styles.tab, active === key && styles.activeTab]}
            onPress={() => setActive(key)}>
            <Icon size={16} color={active === key ? "white" : "black"} />
            <Text style={[styles.tabText, active === key && styles.activeText]}>
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
      <View style={styles.content}>{renderTab()}</View>
    </View>
  );
};

export default TabsNavigator;

const styles = StyleSheet.create({
  tabRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  tab: {
    flex: 1,
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    paddingVertical: 8,
    marginHorizontal: 2,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 6,
  },
  activeTab: {
    backgroundColor: "#4f46e5",
  },
  tabText: {
    fontSize: 13,
    color: "black",
  },
  activeText: {
    color: "white",
    fontWeight: "600",
  },
  content: {
    marginTop: 8,
  },
});

import CurrencyChart from "@/components/tabs/charts/CurrencyChart.v2";
import TransactionList from "@/components/tabs/transactions/TransactionList";
import { Currency } from "@/hooks/useExchangeRatesCharts";
import { useTransactions } from "@/hooks/useTransactions";
import { Account } from "@/types";
import { formatCurrency } from "@/utils/currencyUtils";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Activity, ArrowLeft, TrendingUp } from "lucide-react-native";
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const AccountDetail = () => {
  const { currency, account: accountString } = useLocalSearchParams();
  const currentAccount: Account = JSON.parse(accountString as string);
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("transactions");

  const { transactions } = useTransactions(currentAccount.id);

  const isPLN = currency === "PLN";

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* --- Header --- */}
        <LinearGradient colors={["#6D5FFD", "#8A7CFF"]} style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}>
            <ArrowLeft size={16} color="#FFFFFF" />
            <Text style={styles.backButtonText}>Back to Accounts</Text>
          </TouchableOpacity>

          {/* Header Info */}
          <View style={styles.headerMain}>
            <View style={styles.headerInfo}>
              <View style={styles.iconContainer}>
                <Text style={styles.iconText}>
                  {currentAccount.currency.code}
                </Text>
              </View>
              <View>
                <Text style={styles.headerTitle}>
                  {currentAccount.currency.name}
                </Text>
                <Text style={styles.headerSubtitle}>
                  {isPLN ? "Base Currency Account" : "Foreign Currency Account"}
                </Text>
              </View>
            </View>
            {/* Balance Card */}
            <View style={styles.balanceCard}>
              <Text style={styles.balanceLabel}>Current Balance</Text>
              <View style={styles.balanceRow}>
                <Text style={styles.balanceAmount}>
                  {formatCurrency(currentAccount.balance, currency as string)}
                </Text>
                <Text style={styles.balanceSymbol}>
                  {currentAccount.currency.symbol}
                </Text>
              </View>
              {!isPLN && (
                <Text style={styles.balanceSub}>
                  ≈ {formatCurrency(currentAccount.balance * 4.0)}
                  PLN
                </Text>
              )}
            </View>
          </View>
        </LinearGradient>

        {/* --- Main Content (Tabs) --- */}
        <View style={styles.mainContent}>
          <View style={styles.tabList}>
            <TouchableOpacity
              style={[
                styles.tabTrigger,
                activeTab === "transactions" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("transactions")}>
              <Activity
                size={16}
                color={activeTab === "transactions" ? "white" : "black"}
              />
              <Text
                style={[
                  styles.tabText,
                  activeTab === "transactions" && styles.activeTabText,
                ]}>
                Transactions
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.tabTrigger,
                activeTab === "rates" && styles.activeTab,
              ]}
              onPress={() => setActiveTab("rates")}>
              <TrendingUp
                size={16}
                color={activeTab === "rates" ? "white" : "black"}
              />
              <Text
                style={[
                  styles.tabText,
                  activeTab === "rates" && styles.activeTabText,
                ]}>
                Historical Rates
              </Text>
            </TouchableOpacity>
          </View>

          {/* --- Tab Content --- */}
          <View style={styles.tabContent}>
            {activeTab === "transactions" ? (
              <TransactionList transactions={transactions} />
            ) : (
              <>
                {!isPLN ? (
                  // <HistoricalRatesChart code={currency as Currency} />
                  <CurrencyChart currencies={[currency as Currency]} />
                ) : (
                  <View style={styles.placeholderContainer}>
                    <Text style={styles.placeholderText}>
                      Historical rates are shown for foreign currency accounts.
                    </Text>
                  </View>
                )}
              </>
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default AccountDetail;

// --- Styles ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F6FA",
  },
  scrollContent: {
    flexGrow: 1,
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  errorText: {
    fontSize: 18,
    color: "#EF4444",
    marginBottom: 20,
  },
  backButtonTextPlain: {
    color: "#6D5FFD",
    marginLeft: 8,
    fontWeight: "600",
  },
  // Header
  header: {
    padding: 16,
    paddingTop: 32, // More top padding
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: "flex-start",
    marginBottom: 24,
  },
  backButtonText: {
    color: "#FFFFFF",
    marginLeft: 8,
    fontWeight: "600",
  },
  headerMain: {
    flexDirection: "column",
  },
  headerInfo: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.3)",
    marginRight: 16,
  },
  iconText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  headerTitle: {
    fontSize: 34,
    fontWeight: "bold",
    color: "#FFFFFF",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginTop: 4,
  },
  // Balance Card
  balanceCard: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
  balanceLabel: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginBottom: 8,
  },
  balanceRow: {
    flexDirection: "row",
    alignItems: "baseline",
  },
  balanceAmount: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginRight: 8,
  },
  balanceSymbol: {
    fontSize: 24,
    fontWeight: "600",
    color: "rgba(255, 255, 255, 0.8)",
  },
  balanceSub: {
    fontSize: 12,
    color: "rgba(255, 255, 255, 0.7)",
    marginTop: 8,
  },
  // Main Content
  mainContent: {
    padding: 16,
  },
  // Tab Styles
  tabList: {
    flexDirection: "row",
    justifyContent: "space-between",
    backgroundColor: "#e5e7eb",
    borderRadius: 20,
    padding: 4,
  },
  tabTrigger: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 10,
    marginHorizontal: 2,
    borderRadius: 16,
    gap: 8,
  },
  activeTab: {
    backgroundColor: "#4f46e5",
  },
  tabText: {
    fontSize: 14,
    color: "black",
  },
  activeTabText: {
    color: "white",
    fontWeight: "600",
  },
  tabContent: {
    marginTop: 24,
  },
  // Placeholders
  placeholderContainer: {
    padding: 48,
    backgroundColor: "#F3F4F6",
    borderRadius: 8,
    alignItems: "center",
  },
  placeholderText: {
    color: "#6B7280",
    textAlign: "center",
  },
});

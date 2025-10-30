import AccountList from "@/components/AccountList";
import AppFooter from "@/components/common/AppFooter";
import AppHeader from "@/components/common/AppHeader";
import TabsNavigator from "@/components/tabs/TabsNavigator";
import TotalBalanceCard from "@/components/TotalBalanceCard";
import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <AppHeader />

      <ScrollView contentContainerStyle={styles.content}>
        <TotalBalanceCard />
        <AccountList />
        <TabsNavigator />
      </ScrollView>

      <AppFooter />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
  },
  content: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    paddingBottom: 80,
  },
});

import { useAccounts } from "@/hooks/useAccounts";
import { useRouter } from "expo-router";
import { FlatList, StyleSheet, View } from "react-native";
import AccountCard from "./AccountCard";
import AddAccountCard from "./AddAccountCard";
import SectionTitle from "./common/SectionTitle";

const AccountList = () => {
  const { accounts, addAccount: onAddAccount } = useAccounts();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SectionTitle icon="wallet" title="Your Accounts" />

      <FlatList
        data={accounts}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <AccountCard
            account={item}
            onPress={() => {
              router.push({
                pathname: `/account/[currency]`,
                params: {
                  currency: item.currency.code,
                  account: JSON.stringify(item),
                },
              });
            }}
          />
        )}
        ListFooterComponent={
          <AddAccountCard
            existingCurrencies={accounts.map((account) => account.currency)}
            onAddAccount={onAddAccount}
          />
        }
        getItemLayout={(_, index) => ({
          length: 152,
          offset: 152 * index,
          index,
        })}
        removeClippedSubviews
        initialNumToRender={3}
        contentContainerStyle={styles.scrollContainer}
      />
    </View>
  );
};

export default AccountList;

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 20,
  },
  scrollContainer: {
    paddingHorizontal: 4,
    gap: 12,
  },
});

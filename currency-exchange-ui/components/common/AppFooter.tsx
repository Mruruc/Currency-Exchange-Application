import { StyleSheet, Text, View } from "react-native";

const AppFooter = () => (
  <View style={styles.footer}>
    <Text style={styles.text}>
      Exchange rates provided by National Bank of Poland (NBP)
    </Text>
    <Text style={styles.subText}>
      Simulated transactions only • No real money involved
    </Text>
  </View>
);

export default AppFooter;

const styles = StyleSheet.create({
  footer: {
    borderTopWidth: 1,
    borderColor: "#e5e7eb",
    paddingVertical: 16,
    alignItems: "center",
  },
  text: {
    color: "#6b7280",
    fontSize: 13,
  },
  subText: {
    color: "#9ca3af",
    fontSize: 11,
    marginTop: 4,
  },
});

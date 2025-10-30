import { SUPPORTED_CURRENCIES } from "@/config/currencies";
import { Currency } from "@/types";
import { Plus, X } from "lucide-react-native";
import { useState } from "react";
import { Alert, Modal, Pressable, StyleSheet, Text, View } from "react-native";

interface Props {
  existingCurrencies: Currency[];
  onAddAccount: (currency: string) => void;
}


const AddAccountCard = ({ existingCurrencies, onAddAccount }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  const available = SUPPORTED_CURRENCIES.filter(
    (currency) => !existingCurrencies.find((c) => c.code === currency.code)
  );

  const handleAddAccount = (currencyCode: string) => {
    onAddAccount(currencyCode);
    setIsOpen(false);
    Alert.alert(
      "✅ Account Added",
      `Successfully added ${currencyCode} account.`
    );
  };

  return (
    <>
      {/* Add Card */}
      <Pressable
        onPress={() => setIsOpen(true)}
        android_ripple={{ color: "rgba(79,70,229,0.2)", borderless: false }}
        style={({ pressed }) => [
          styles.addCard,
          pressed && { transform: [{ scale: 0.97 }] },
        ]}>
        <View style={styles.addCircle}>
          <Plus size={28} color="#fff" />
        </View>
        <Text style={styles.addText}>Add Account</Text>
      </Pressable>

      {/* Modal */}
      <Modal
        visible={isOpen}
        animationType="fade"
        transparent
        onRequestClose={() => setIsOpen(false)}>
        <View style={styles.overlay}>
          <View style={styles.card}>
            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Add New Currency Account</Text>
              <Pressable onPress={() => setIsOpen(false)} hitSlop={8}>
                <X size={20} color="#6b7280" />
              </Pressable>
            </View>

            {/* Info Section */}
            <View style={styles.infoBox}>
              <Text style={styles.infoLabel}>Supported Currencies</Text>
              <Text style={styles.infoValue}>USD, EUR, GBP, CHF, JPY</Text>
            </View>

            {/* Options */}
            {available.length > 0 ? (
              <View style={styles.list}>
                {available.map((curr) => (
                  <Pressable
                    key={curr.code}
                    onPress={() => handleAddAccount(curr.code)}
                    android_ripple={{ color: "rgba(79,70,229,0.1)" }}
                    style={({ pressed }) => [
                      styles.option,
                      pressed && { backgroundColor: "#eef2ff" },
                    ]}>
                    <Text style={styles.optionText}>
                      {curr.symbol} {curr.name} ({curr.code})
                    </Text>
                  </Pressable>
                ))}
              </View>
            ) : (
              <Text style={styles.noOptionsText}>
                All supported accounts already added.
              </Text>
            )}

            {/* Actions */}
            <View style={styles.actions}>
              <Pressable
                style={[styles.button, styles.cancel]}
                android_ripple={{ color: "#e5e7eb" }}
                onPress={() => setIsOpen(false)}>
                <Text style={[styles.buttonText, styles.cancelText]}>
                  Cancel
                </Text>
              </Pressable>
            </View>

            {/* Footer */}
            <View style={styles.footerNote}>
              <Text style={styles.footerText}>
                🌍 Each currency account starts with a 0.00 balance.
              </Text>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

export default AddAccountCard;

const styles = StyleSheet.create({
  // main add card
  addCard: {
    width: 140,
    height: 120,
    borderRadius: 16,
    borderWidth: 2,
    borderStyle: "dashed",
    borderColor: "#4f46e5",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#eef2ff",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },
  addCircle: {
    backgroundColor: "#4f46e5",
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
  },
  addText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "600",
    color: "#4f46e5",
  },

  // modal
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.55)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: 380,
    borderRadius: 14,
    padding: 20,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  infoBox: {
    backgroundColor: "#eef2ff",
    borderColor: "#4f46e5",
    borderWidth: 0.7,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
  },
  infoLabel: {
    fontSize: 13,
    color: "#6b7280",
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "600",
    color: "#111827",
  },
  list: {
    marginBottom: 16,
  },
  option: {
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e5e7eb",
    backgroundColor: "#fff",
    marginBottom: 8,
    elevation: 1,
  },
  optionText: {
    fontSize: 15,
    color: "#111827",
  },
  noOptionsText: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: 14,
    marginBottom: 16,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 18,
  },
  cancel: {
    backgroundColor: "#f3f4f6",
  },
  buttonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  cancelText: {
    color: "#111827",
  },
  footerNote: {
    backgroundColor: "#f9fafb",
    borderRadius: 8,
    padding: 8,
    marginTop: 14,
  },
  footerText: {
    fontSize: 12,
    color: "#6b7280",
    textAlign: "center",
  },
});

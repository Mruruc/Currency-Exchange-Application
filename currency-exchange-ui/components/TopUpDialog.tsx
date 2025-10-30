import { Plus, X } from "lucide-react-native";
import { useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

interface Props {
  visible: boolean;
  onClose: () => void;
  onTopUp: (amount: number) => void;
}

const TopUpDialog = ({ visible, onClose, onTopUp }: Props) => {
  const [amount, setAmount] = useState("");

  const handleConfirm = () => {
    const numAmount = parseFloat(amount);
    if (!numAmount || numAmount <= 0) {
      Alert.alert("Invalid amount", "Please enter a valid amount.");
      return;
    }
    if (numAmount > 100000) {
      Alert.alert("Limit exceeded", "Maximum top-up amount is 100 000 PLN.");
      return;
    }
    onTopUp(numAmount);
    Alert.alert("Success", `Added ${numAmount.toFixed(2)} PLN successfully.`);
    setAmount("");
    onClose();
  };

  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Top Up PLN Balance</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <X size={20} color="#6b7280" />
            </Pressable>
          </View>

          <View style={styles.infoBox}>
            <Text style={styles.infoLabel}>Currency</Text>
            <Text style={styles.infoValue}>PLN (Polish Złoty)</Text>
          </View>

          <View style={styles.field}>
            <Text style={styles.label}>Amount</Text>
            <TextInput
              placeholder="Enter amount in PLN"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              style={styles.input}
            />
            <Text style={styles.helper}>
              Maximum 100 000 PLN per transaction
            </Text>
          </View>

          <View style={styles.actions}>
            <Pressable style={[styles.button, styles.cancel]} onPress={onClose}>
              <Text style={[styles.buttonText, styles.cancelText]}>Cancel</Text>
            </Pressable>

            <Pressable
              style={[styles.button, styles.confirm]}
              onPress={handleConfirm}>
              <Plus size={16} color="white" style={{ marginRight: 4 }} />
              <Text style={[styles.buttonText, { color: "white" }]}>
                Confirm Top Up
              </Text>
            </Pressable>
          </View>

          <View style={styles.footerNote}>
            <Text style={styles.footerText}>
              💰 This is a simulated top-up for demonstration purposes only
            </Text>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default TopUpDialog;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    backgroundColor: "#fff",
    width: "100%",
    maxWidth: 380,
    borderRadius: 12,
    padding: 20,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  infoBox: {
    backgroundColor: "#eef2ff",
    borderColor: "#4f46e5",
    borderWidth: 0.5,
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
  field: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 4,
  },
  input: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
  },
  helper: {
    fontSize: 12,
    color: "#6b7280",
    marginTop: 4,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  button: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    paddingVertical: 10,
    marginHorizontal: 4,
  },
  cancel: {
    backgroundColor: "#f3f4f6",
  },
  confirm: {
    backgroundColor: "#16a34a",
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
    marginTop: 12,
  },
  footerText: {
    fontSize: 11,
    color: "#6b7280",
    textAlign: "center",
  },
});

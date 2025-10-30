import { Picker } from "@react-native-picker/picker";
import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

interface Props {
  label: string;
  amount: string;
  onAmountChange?: (val: string) => void;
  editable?: boolean;
  currency: string;
  currencies: string[];
  onCurrencyChange?: (val: string) => void;
  balanceText?: string;
}

const ExchangeInput: React.FC<Props> = ({
  label,
  amount,
  onAmountChange,
  editable = true,
  currency,
  currencies,
  onCurrencyChange,
  balanceText,
}) => {
  return (
    <View style={styles.section}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.row}>
        <TextInput
          style={[styles.input, !editable && styles.disabledInput]}
          keyboardType="numeric"
          value={amount}
          onChangeText={onAmountChange}
          editable={editable}
          placeholder="0.00"
        />
        <View style={styles.pickerContainer}>
          <Picker
            selectedValue={currency}
            onValueChange={onCurrencyChange}
            style={styles.picker}>
            {currencies.map((code) => (
              <Picker.Item key={code} label={code} value={code} />
            ))}
          </Picker>
        </View>
      </View>
      {balanceText && <Text style={styles.balanceText}>{balanceText}</Text>}
    </View>
  );
};

export default ExchangeInput;

const styles = StyleSheet.create({
  section: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#374151",
    marginBottom: 8,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    flex: 1,
    height: 50,
    borderColor: "#D1D5DB",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 18,
    color: "#111827",
    backgroundColor: "#FFFFFF",
  },
  disabledInput: {
    backgroundColor: "#F3F4F6",
    color: "#6B7280",
  },
  pickerContainer: {
    width: 110,
    height: 50,
    borderColor: "#D1D5DB",
    borderWidth: 1,
    borderRadius: 10,
    marginLeft: 8,
    justifyContent: "center",
    overflow: "hidden",
  },
  picker: {
    height: 50,
    width: "100%",
  },
  balanceText: {
    color: "#6B7280",
    fontSize: 12,
    marginTop: 4,
  },
});

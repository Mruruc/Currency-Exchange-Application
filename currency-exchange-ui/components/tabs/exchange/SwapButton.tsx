import React from "react";
import { TouchableOpacity, StyleSheet } from "react-native";
import { ArrowDownUp } from "lucide-react-native";

export const SwapButton = ({ onPress, disabled }) => (
  <TouchableOpacity
    onPress={onPress}
    disabled={disabled}
    style={[styles.button, disabled && styles.disabled]}>
    <ArrowDownUp size={20} color="#4B5563" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  button: {
    alignSelf: "center",
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 24,
    width: 48,
    height: 48,
    justifyContent: "center",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.5,
  },
});

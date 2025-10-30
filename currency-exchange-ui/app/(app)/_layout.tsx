import { Stack } from "expo-router";
import { StyleSheet } from "react-native";

const AppLayout = () => {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="account/[currency]"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
};

export default AppLayout;

const styles = StyleSheet.create({});

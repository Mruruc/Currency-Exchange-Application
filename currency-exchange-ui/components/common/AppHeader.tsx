import { useAuth } from "@/context/AuthContext";
import { LinearGradient } from "expo-linear-gradient";
import { LogOut, Wallet } from "lucide-react-native";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

const AppHeader = () => {
  const { signOut } = useAuth();

  return (
    <LinearGradient colors={["#4f46e5", "#6366f1"]} style={styles.container}>
      <View style={styles.inner}>
        <View style={styles.left}>
          <View style={styles.iconContainer}>
            <Wallet size={24} color="white" />
          </View>
          <View>
            <Text style={styles.title}>Currency Exchange</Text>
            <Text style={styles.subtitle}>PLN Base Exchange</Text>
          </View>
        </View>

        <View style={styles.right}>
          <TouchableOpacity
            style={styles.logoutButton}
            onPress={() => signOut()}>
            <LogOut size={20} color={"#e43535ff"} />
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>NBP Rates</Text>
          </View>
        </View>
      </View>
    </LinearGradient>
  );
};

export default AppHeader;

const styles = StyleSheet.create({
  container: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    elevation: 4,
  },
  inner: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  left: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  right: {
    flexDirection: "column",
    alignItems: "center",
    gap: 12,
  },
  iconContainer: {
    backgroundColor: "rgba(255,255,255,0.2)",
    padding: 8,
    borderRadius: 12,
  },
  title: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold",
  },
  subtitle: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 13,
  },
  badge: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 4,
    paddingHorizontal: 12,
    borderRadius: 50,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  badgeText: {
    color: "white",
    fontSize: 12,
    fontWeight: "500",
  },
  logoutText: {
    color: "#e43535",
    fontWeight: "600",
    fontSize: 14,
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    paddingVertical: 3,
    paddingHorizontal: 8,
    borderRadius: 20,
    gap: 4,
  },
});

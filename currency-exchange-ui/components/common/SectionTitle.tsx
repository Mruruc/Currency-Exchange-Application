import { Clock, LineChart, TrendingUp, Wallet } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

const icons: Record<string, any> = {
  wallet: Wallet,
  trending: TrendingUp,
  clock: Clock,
  chart: LineChart,
};

interface SectionTitleProps {
  icon: keyof typeof icons;
  title: string;
}

const SectionTitle = ({ icon, title }: SectionTitleProps) => {
  const Icon = icons[icon];
  return (
    <View style={styles.container}>
      <Icon size={20} color="#4f46e5" />
      <Text style={styles.title}>{title}</Text>
    </View>
  );
};

export default SectionTitle;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    gap: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },
});

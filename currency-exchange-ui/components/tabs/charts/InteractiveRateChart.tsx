import LoadingView from "@/components/common/LoadingView";
import { useFont } from "@shopify/react-native-skia";
import { StyleSheet, View } from "react-native";
import { CartesianChart, Line, useChartPressState } from "victory-native";
import ChartTooltip from "./ChartTooltip";

interface InteractiveRateChartProps {
  chartData: { x: number; rate: number }[];
}

const InteractiveRateChart = ({ chartData }: InteractiveRateChartProps) => {
  const font = useFont(require("@/assets/fonts/Inter_18pt-Medium.ttf"), 12);

  const { state: chartState, isActive } = useChartPressState({
    x: 0,
    y: { rate: 0 },
  });

  if (!font) {
    return <LoadingView message="Loading assets..." />;
  }

  return (
    <View style={styles.chartWrapper}>
      <CartesianChart
        data={chartData}
        xKey="x"
        yKeys={["rate"]}
        padding={{ left: 10, right: 10, bottom: 20, top: 20 }}
        chartPressState={chartState}
        axisOptions={{
          font,
          formatXLabel: (ms) => {
            const date = new Date(ms);
            return `${date.getMonth() + 1}/${date.getDate()}`;
          },
          formatYLabel: (val) => `${val.toFixed(2)}`,
          lineColor: "#6B7280",
          labelColor: "#6B7280",
        }}
        renderOutside={() => (
          <ChartTooltip
            isActive={isActive}
            chartState={chartState}
            font={font}
          />
        )}>
        {({ points }) => (
          <Line
            points={points.rate}
            color="#3B82F6"
            strokeWidth={3}
            animate={{ type: "timing", duration: 500 }}
          />
        )}
      </CartesianChart>
    </View>
  );
};
export default InteractiveRateChart;

const styles = StyleSheet.create({
  chartWrapper: {
    flex: 1,
    width: "100%",
  },
});

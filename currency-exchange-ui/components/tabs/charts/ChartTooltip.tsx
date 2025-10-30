import {
  Circle,
  Path,
  SkFont,
  Skia,
  Text as SkiaText,
} from "@shopify/react-native-skia";
import { ChartPressState } from "victory-native";

interface ChartTooltipProps {
  isActive: boolean;
  chartState: ChartPressState<{ x: number; y: { rate: number } }>;
  font: SkFont;
}

const ChartTooltip = ({ isActive, chartState, font }: ChartTooltipProps) => {
  if (!isActive || !font) return null;

  const rateValue = chartState.y.rate.value.value.toFixed(4);
  const label = `${rateValue} PLN`;
  const textWidth = font.measureText(label).width;

  const textX = chartState.x.position.value - textWidth / 2;
  const textY = chartState.y.rate.position.value - 8;

  const bgRect = Skia.XYWHRect(
    textX - 8,
    chartState.y.rate.position.value - 24,
    textWidth + 16,
    24
  );

  const bgPath = Skia.Path.Make();
  bgPath.addRRect(Skia.RRectXY(bgRect, 4, 4));

  return (
    <>
      <Path path={bgPath} color={"#FFFFFF"} style="fill" />
      <Path path={bgPath} color="#3B82F6" style="stroke" strokeWidth={1} />
      <SkiaText x={textX} y={textY} text={label} font={font} color="#111827" />
      <Circle
        cx={chartState.x.position}
        cy={chartState.y.rate.position}
        r={5}
        color="#3B82F6"
      />
    </>
  );
};

export default ChartTooltip;

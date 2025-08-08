import * as echarts from "echarts/core";
import { LineChart as EChart } from "echarts/charts";
import {
  TitleComponent,
  GridComponent,
  TooltipComponent,
  LegendComponent,
} from "echarts/components";
import { LabelLayout, UniversalTransition } from "echarts/features";
import { CanvasRenderer } from "echarts/renderers";
import { useCallback, useEffect, useRef } from "react";

echarts.use([
  EChart,
  TitleComponent,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
]);

interface LineChartProps {
  options: () => echarts.EChartsCoreOption;
  style?: React.CSSProperties;
}

const LineChart: React.FC<LineChartProps> = ({ style, options }) => {
  const ref = useRef<HTMLDivElement>(null);
  const echart = useRef<echarts.ECharts>(null);

  useEffect(() => {
    if (!ref.current || echart.current) {
      return;
    }
    echart.current = echarts.init(ref.current);
  }, []);

  useEffect(() => {
    if (!echart.current) {
      return;
    }
    echart.current.setOption(options());
  }, [options]);

  const onResize = useCallback(() => {
    if (echart.current) {
      echart.current.setOption(options());
      echart.current.resize();
    }
  }, [options])

  useEffect(() => {
    if (echart.current && typeof window !== "undefined") {
      window.addEventListener("resize", onResize);
    }
    return () => {
      if (typeof window!== "undefined") {
        window.removeEventListener("resize", onResize);
      }
    };
  }, [onResize, options]);

  
  useEffect(() => {
    return () => {
      if (echart.current) {
        echart.current.dispose();
        echart.current = null;
      }
    };
  }, []);

  return <div ref={ref} style={style}></div>;
};
export default LineChart;

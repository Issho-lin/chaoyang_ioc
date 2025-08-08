/*
 * @Author: linqibin
 * @Date: 2025-07-09 11:36:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 09:06:14
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import * as echarts from "echarts/core";
import { PieChart as EChart } from "echarts/charts";
import {
  TitleComponent,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  GraphicComponent 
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
  GraphicComponent,
  LabelLayout,
  UniversalTransition,
  CanvasRenderer,
]);

interface PieChartProps {
  options: () => echarts.EChartsCoreOption;
  style?: React.CSSProperties;
}

const PieChart: React.FC<PieChartProps> = ({ style, options }) => {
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
export default PieChart;

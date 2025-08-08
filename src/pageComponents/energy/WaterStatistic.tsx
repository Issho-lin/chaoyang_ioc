/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:56:55
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 10:20:14
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getWaterStatistic } from "@/api/energy";
import LineChart from "@/components/LineChart";
import { cfz } from "@/utils";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as echarts from "echarts/core";
import { ChartLinearColors } from "@/constants";

const WaterStatistic: React.FC = () => {
  const [data, setData] = useState<ResEnergyStatistic[]>([]);

  useEffect(() => {
    getWaterStatistic().then((res) => {
      setData(res);
    });
  }, []);

  const x = useMemo(() => {
    return data[0]?.x ?? [];
  }, [data]);

  const options = useCallback(() => {
    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow",
        },
        textStyle: {
          fontSize: cfz(14),
        },
      },
      grid: {
        top: "20%",
        left: "3%",
        right: "4%",
        bottom: "10%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: x,
        axisLabel: {
          color: "#BCC7D8",
          fontSize: cfz(12),
        },
        axisTick: {
          show: false,
        },
        axisLine: {
          lineStyle: {
            color: "rgba(255, 255, 255, 0.1)",
          },
        },
      },
      yAxis: {
        type: "value",
        name: `单位（吨）`,
        nameGap: cfz(20),
        nameTextStyle: {
          color: "#BCC7D8",
          fontSize: cfz(12),
        },
        axisLabel: {
          color: "#BCC7D8",
          fontSize: cfz(12),
        },
        splitLine: {
          lineStyle: {
            color: "rgba(255, 255, 255, 0.1)",
            type: "dashed",
          },
        },
      },
      legend: {
        data: data.map((item) => item.title),
        top: "5%",
        right: "5%",
        itemWidth: cfz(14),
        itemHeight: cfz(4),
        icon: "rect",
        itemGap: cfz(25),
        textStyle: {
          color: "#B5D4F4",
          fontSize: cfz(12),
        },
      },
      series: data.map((item, index) => ({
        name: item.title,
        data: item.data,
        type: "line",
        smooth: true,
        showSymbol: false,
        itemStyle: {
          color: ChartLinearColors[index].color,
        },
        lineStyle: {
          color: ChartLinearColors[index].color,
          width: cfz(2),
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(
            0,
            0,
            0,
            1,
            ChartLinearColors[index].linear
          ),
        },
      })),
    };
  }, [x, data]);
  return (
    <LineChart options={options} style={{ width: "100%", height: "100%" }} />
  );
};
export default WaterStatistic;

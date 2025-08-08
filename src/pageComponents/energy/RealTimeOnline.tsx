/*
 * @Author: linqibin
 * @Date: 2025-07-31 11:29:45
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 09:08:18
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import BarChart from "@/components/BarChart";
import Subtitle from "@/components/Subtitle";
import { cfz, pw } from "@/utils";
import { useCallback } from "react";
import * as echarts from "echarts/core";

interface IProps {
  data: ResExhaustDeviceStatistic["days"];
}

const RealTimeOnline: React.FC<IProps> = ({ data }) => {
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
        top: "15%",
        left: "3%",
        right: "4%",
        bottom: "5%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: data.map((item) => item.x),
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
        // max: 100,
        axisLabel: {
          formatter: "{value}%",
          color: "#BCC7D8",
          fontSize: cfz(12),
        },
        splitLine: {
          lineStyle: {
            color: "rgba(255, 255, 255, 0.1)",
            type: 'dashed'
          },
        },
      },
      series: [
        {
          name: "实时在线率",
          data: data.map((item) => item.online),
          type: "bar",
          barWidth: cfz(8),
          showBackground: false,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(38, 184, 252, 1)' },
              { offset: 1, color: 'rgba(0, 118, 249, 0.53)' }
            ])
          }
        },
      ],
    };
  }, [data]);
  return (
    <div className="flex flex-col h-full w-2/4">
      <Subtitle text="实时在线" />
      <BarChart
        options={options}
        style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
      />
    </div>
  );
};
export default RealTimeOnline;

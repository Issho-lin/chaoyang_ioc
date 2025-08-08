/*
 * @Author: linqibin
 * @Date: 2025-07-31 11:40:42
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 10:18:56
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
  data: ResExhaustDeviceStatistic["weeks"];
}

const WeekOperation: React.FC<IProps> = ({ data }) => {
  const options = useCallback(() => {
    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow",
        },
        textStyle: {
          fontSize: cfz(14)
        }
      },
      grid: {
        top: "25%",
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
          fontSize: cfz(12)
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
          fontSize: cfz(12)
        },
        splitLine: {
          lineStyle: {
            color: "rgba(255, 255, 255, 0.1)",
            type: "dashed",
          },
        },
      },
      legend: {
        top: "5%",
        left: "center",
        itemWidth: cfz(12),
        itemHeight: cfz(6),
        itemGap: cfz(20),
        textStyle: {
          color: "#ffffff",
          fontSize: cfz(12),
        },
      },
      series: [
        {
          name: "设备在线率",
          data: data.map((item) => item.online),
          type: "bar",
          barWidth: cfz(10),
          barGap: cfz(0),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(38, 184, 252, 1)' },
              { offset: 1, color: 'rgba(0, 118, 249, 0.53)' }
            ])
          }
        },
        {
          name: "设备告警率",
          data: data.map((item) => item.alarm),
          type: "bar",
          barWidth: cfz(10),
          barGap: cfz(0.5),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(16, 255, 213, 1)' },
              { offset: 1, color: 'rgba(4, 160, 154, 0.37)' }
            ])
          }
        },
      ],
    };
  }, [data]);
  return (
    <div className="flex flex-col h-full w-[48%]">
      <Subtitle text="7天运营情况" />
      <BarChart
        options={options}
        style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
      />
    </div>
  );
};
export default WeekOperation;

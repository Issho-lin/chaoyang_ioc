/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:55:36
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 09:16:05
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getElectricityUsage } from "@/api/energy";
import BarChart from "@/components/BarChart";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as echarts from "echarts/core";
import Subtitle from "@/components/Subtitle";

const ElectricityUsage: React.FC = () => {
  const [data, setData] = useState<ResEnergyUsage>({ title: "", data: [] });

  useEffect(() => {
    getElectricityUsage().then((res) => {
      console.log(res)
      setData(res);
    });
  }, []);

  useEffect(() => {
    console.log(data.data)
  }, [data])

  const x = useMemo<string[]>(() => {
    return data.data.map((item) => item.enterpriseName);
  }, [data]);

  const y = useMemo<number[]>(() => {
    return data.data.map((item) => item.usage);
  }, [data]);

  const unit = useMemo(() => {
    return data.data[0]?.unit
  }, [data])

  const options = useCallback(() => {
    return {
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "shadow",
        },
        textStyle: {
          fontSize: cfz(12),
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
      series: [
        {
          name: "用电量",
          data: y,
          type: "bar",
          barWidth: cfz(16),
          showBackground: false,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "rgba(38, 184, 252, 1)" },
              { offset: 1, color: "rgba(0, 118, 249, 0.53)" },
            ]),
          },
        },
      ],
    };
  }, [x, y]);
  return (
    <div className="flex-1" style={{ paddingLeft: pw(24) }}>
      <Subtitle text={data.title ? `${data.title}（单位：${unit}）` : ''} style={{ width: "70%" }} />
      <BarChart
        options={options}
        style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
      />
    </div>
  );
};
export default ElectricityUsage;

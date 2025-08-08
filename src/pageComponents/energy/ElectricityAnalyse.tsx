/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:56:25
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 09:31:18
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getElectricityAnalysis } from "@/api/energy";
import LineChart from "@/components/LineChart";
import MidTabs from "@/components/MidTabs";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as echarts from "echarts/core";

const tabs = [
  { name: "月", value: "month" },
  { name: "年", value: "year" },
];

const ElectricityAnalyse: React.FC = () => {
  const [dayType, setDayType] = useState("month");
  const [data, setData] = useState<ResEnergyAnalyse>({
    month: [],
    year: [],
    unit: "",
  });

  useEffect(() => {
    getElectricityAnalysis().then((res) => {
      setData(res);
    });
  }, []);

  const list = useMemo(() => {
    if (dayType === "month") {
      return data.month;
    }
    return data.year;
  }, [data, dayType]);

  const x = useMemo(() => {
    return list.map((item) => item.x);
  }, [list]);

  const y = useMemo(() => {
    return list.map((item) => item.y);
  }, [list]);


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
        name: `单位（kw.h）`,
        nameGap: cfz(20),
        nameTextStyle: {
          color: "#BCC7D8",
          fontSize: cfz(12)
        },
        axisLabel: {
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
      series: [
        {
          name: "用电量",
          data: y,
          type: "line",
          smooth: true,
          showSymbol: false,
          itemStyle: {
            color: "#06FCEE",
          },
          lineStyle: {
            color: "#06FCEE",
            width: cfz(2)
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(11, 189, 255, 0.21)' },
                { offset: 1, color: 'rgba(7, 30, 56, 0.11)' }
              ])
          }
        },
      ],
    };
  }, [x, y]);
  return (
    <>
      <LineChart options={options} style={{ width: '100%', height: '100%' }} />
      <MidTabs
        tabs={tabs}
        value={dayType}
        onChange={setDayType}
        className="absolute"
        style={{ top: pw(10), right: pw(40) }}
      />
    </>
  );
};
export default ElectricityAnalyse;

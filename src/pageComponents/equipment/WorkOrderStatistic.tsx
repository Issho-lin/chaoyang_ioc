/*
 * @Author: linqibin
 * @Date: 2025-07-15 15:02:59
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 17:51:36
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getWorkOrderStatistic } from "@/api/equipment";
import Box from "@/components/Box";
import LineChart from "@/components/LineChart";
import MidTabs from "@/components/MidTabs";
import { useCallback, useEffect, useState } from "react";
import * as echarts from "echarts/core";
import { cfz, pw } from "@/utils";

const tabs = [
  { name: "日", value: "day" },
  { name: "月", value: "month" },
  { name: "年", value: "year" },
];

const WorkOrderStatistic: React.FC = () => {
  const [tab, setTab] = useState("day");
  const [data, setData] = useState<ResWorkOrderStatistic>({
    day: [],
    month: [],
    year: [],
  });
  useEffect(() => {
    getWorkOrderStatistic().then((res) => {
      setData(res);
    });
  }, []);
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
      legend: {
        data: ["工单总量", "已完成"],
        top: '5%',
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        icon: 'circle',
        itemGap: cfz(25),
        textStyle: {
            color: '#B5D4F4',
            fontSize: cfz(12)
        }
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
        data: data[tab as "day" | "month" | "year"].map((item) => item.x),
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
          name: "工单总量",
          data: data[tab as "day" | "month" | "year"].map((item) => item.total),
          type: "line",
          smooth: true,
          showSymbol: false,
          itemStyle: {
            color: "#06FCEE",
          },
          lineStyle: {
            color: "#06FCEE",
            width: cfz(2),
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(11, 189, 255, 0.21)' },
                { offset: 1, color: 'rgba(7, 30, 56, 0.11)' }
              ])
          }
        },
        {
          name: "已完成",
          data: data[tab as "day" | "month" | "year"].map(
            (item) => item.finished
          ),
          type: "line",
          smooth: true,
          showSymbol: false,
          itemStyle: {
            color: "#0E9CFF",
          },
          lineStyle: {
            color: "#0E9CFF",
          },
          areaStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(14, 156, 255, 1)' },
                { offset: 1, color: 'rgba(4, 23, 40, 0.15)' }
              ])
          }
        },
      ],
    };
  }, [data, tab]);
  return (
    <Box
      title="工单情况统计"
      style={{ width: pw(847), height: pw(337) }}
      contentClass="relative"
    >
      <LineChart options={options} style={{ width: "100%", height: "100%" }} />
      <MidTabs tabs={tabs} value={tab} onChange={setTab} className="absolute" style={{ right: pw(30), top: pw(10) }} />
    </Box>
  );
};
export default WorkOrderStatistic;

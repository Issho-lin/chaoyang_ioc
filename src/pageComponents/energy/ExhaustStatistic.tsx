/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:57:45
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 10:39:01
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getExhaustStatistic } from "@/api/energy";
import Box from "@/components/Box";
import LineChart from "@/components/LineChart";
import StatisticCard from "@/components/StatisticCard";
import Tabs from "@/components/Tabs";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useMemo, useState } from "react";

const tabs = [
  { name: "排污数据", value: "1" },
  { name: "污水排放量", value: "2" },
  { name: "污水处理率", value: "3" },
  { name: "污水年处理率", value: "4" },
];

const ExhaustStatistic: React.FC = () => {
  const [activeTab, setActiveTab] = useState(tabs[0].value);

  const [data, setData] = useState<ResExhaustStatistic>({
    statistic: [],
    day:[],
    year: [],
  });

  useEffect(() => {
    getExhaustStatistic().then((res) => {
      setData(res);
    });
  }, []);

  const dayX = useMemo(() => {
    return data.day.map((item) => item.x);
  }, [data]);

  const dayData = useMemo(() => {
    return data.day.map((item) => item.value);
  }, [data]);

  const dayRate = useMemo(() => {
    return data.day.map((item) => item.rate);
  }, [data]);

  const dayDataOption = useCallback(() => {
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
        left: "7%",
        right: "4%",
        bottom: "15%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: dayX,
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
        name: `单位（${data.day[0]?.unit}）`,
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
          name: "排污数据",
          data: dayData,
          type: "line",
          smooth: false,
          showSymbol: false,
          itemStyle: {
            color: "#63DCFE",
          },
          lineStyle: {
            color: "#63DCFE",
            width: cfz(2),
          },
        },
      ],
    };
  }, [data.day, dayData, dayX]);

  const dayRateOption = useCallback(() => {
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
        left: "5%",
        right: "4%",
        bottom: "15%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: dayX,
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
        nameGap: cfz(20),
        nameTextStyle: {
          color: "#BCC7D8",
          fontSize: cfz(12)
        },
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
      series: [
        {
          name: "污水处理率",
          data: dayRate,
          type: "line",
          smooth: false,
          showSymbol: false,
          itemStyle: {
            color: "#06FCEE",
          },
          lineStyle: {
            color: "#06FCEE",
            width: cfz(2),
          },
        },
      ],
    };
  }, [dayRate, dayX]);

  const yearX = useMemo(() => {
    return data.year.map((item) => item.x);
  }, [data]);

  const yearData = useMemo(() => {
    return data.year.map((item) => item.value);
  }, [data]);

  const yearRate = useMemo(() => {
    return data.year.map((item) => item.rate);
  }, [data]);

  const yearDataOption = useCallback(() => {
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
        left: "5%",
        right: "4%",
        bottom: "15%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: yearX,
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
        name: `单位（${data.year?.[0].unit}）`,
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
          name: "污水排放量",
          data: yearData,
          type: "line",
          smooth: false,
          showSymbol: false,
          itemStyle: {
            color: "#63DCFE",
          },
          lineStyle: {
            color: "#63DCFE",
            width: cfz(2),
          },
        },
      ],
    };
  }, [data.year, yearData, yearX]);

  const yearRateOption = useCallback(() => {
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
        left: "5%",
        right: "4%",
        bottom: "15%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: yearX,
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
        nameGap: cfz(20),
        nameTextStyle: {
          color: "#BCC7D8",
          fontSize: cfz(12)
        },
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
      series: [
        {
          name: "污水处理率",
          data: yearRate,
          type: "line",
          smooth: false,
          showSymbol: false,
          itemStyle: {
            color: "#06FCEE",
          },
          lineStyle: {
            color: "#06FCEE",
            width: cfz(2),
          },
        },
      ],
    };
  }, [yearRate, yearX]);

  return (
    <Box
      title="排污统计"
      style={{ width: pw(786), height: pw(317) }}
      contentStyle={{ padding: `${pw(14)} ${pw(18)}` }}
    >
      <div
        style={{ width: pw(274) }}
        className="flex flex-wrap justify-between"
      >
        {data.statistic.map((item, index) => (
          <StatisticCard
            key={index}
            style={{ width: pw(132), height: pw(110) }}
            {...item}
          />
        ))}
      </div>
      <div className="h-full" style={{ width: `calc(100% - ${pw(292)})`, marginLeft: pw(18), paddingRight: pw(12) }}>
        <Tabs
          tabs={tabs}
          value={activeTab}
          onChange={setActiveTab}
          className="justify-between"
          style={{ width: pw(96.7), height: pw(31), backgroundSize: `${pw(106.7)} ${pw(41)}` }}
        />
        {activeTab === "1" && <LineChart options={dayDataOption} style={{ width: "100%", height: "100%" }} />}
        {activeTab === "2" && <LineChart options={yearDataOption} style={{ width: "100%", height: "100%" }} />}
        {activeTab === "3" && <LineChart options={dayRateOption} style={{ width: "100%", height: "100%" }} />}
        {activeTab === "4" && <LineChart options={yearRateOption} style={{ width: "100%", height: "100%" }} />}
      </div>
    </Box>
  );
};
export default ExhaustStatistic;

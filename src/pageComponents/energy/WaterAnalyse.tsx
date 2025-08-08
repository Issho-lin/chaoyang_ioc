import { getWaterAnalysis } from "@/api/energy";
import LineChart from "@/components/LineChart";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as echarts from "echarts/core";
import { cfz, pw } from "@/utils";
import MidTabs from "@/components/MidTabs";

const tabs = [
  { name: "月", value: "month" },
  { name: "年", value: "year" },
];

const WaterAnalyse: React.FC = () => {
  const [dayType, setDayType] = useState("month");
  const [data, setData] = useState<ResEnergyAnalyse>({
    month: [],
    year: [],
    unit: "",
  });

  useEffect(() => {
    getWaterAnalysis().then((res) => {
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
        name: `单位（吨）`,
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
          name: "用水量",
          data: y,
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
              { offset: 0, color: "rgba(11, 189, 255, 0.21)" },
              { offset: 1, color: "rgba(7, 30, 56, 0.11)" },
            ]),
          },
        },
      ],
    };
  }, [x, y]);
  return (
    <>
      <LineChart options={options} style={{ width: "100%", height: "100%" }} />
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
export default WaterAnalyse;

import { getNewAlarmTrend } from "@/api/equipment";
import LineChart from "@/components/LineChart";
import Subtitle from "@/components/Subtitle";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useState } from "react";
import * as echarts from "echarts/core";

const AlarmTrend: React.FC = () => {
  const [data, setData] = useState<ResAlarmTrend[]>([]);
  useEffect(() => {
    getNewAlarmTrend().then((res) => {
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
      grid: {
        top: "15%",
        left: "3%",
        right: "4%",
        bottom: "10%",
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
          name: "新增告警数量",
          data: data.map((item) => item.y),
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
      ],
    };
  }, [data]);

  return (
    <div className="flex flex-col h-full w-full">
      <Subtitle text="新增告警趋势" style={{ width: "46%" }} />
      <LineChart
        options={options}
        style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
      />
    </div>
  );
};
export default AlarmTrend;

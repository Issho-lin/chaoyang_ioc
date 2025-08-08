/*
 * @Author: linqibin
 * @Date: 2025-07-15 10:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 16:11:14
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
/*
 * @Author: linqibin
 * @Date: 2025-07-15 10:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 14:35:38
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getNewDeviceTrend } from "@/api/equipment";
import BarChart from "@/components/BarChart";
import Subtitle from "@/components/Subtitle";
import { cfz, pw } from "@/utils";
import * as echarts from "echarts/core";
import { useCallback, useEffect, useState } from "react";

const DeviceTrend: React.FC = () => {
  const [data, setData] = useState<ResDeviceTrend[]>([]);
  useEffect(() => {
    getNewDeviceTrend().then((res) => {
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
          fontSize: cfz(14)
        }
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
        minInterval: 1,
        startValue: 0,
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
          name: "新增设备数",
          data: data.map((item) => item.y),
          type: "bar",
          barWidth: cfz(14),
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
    <div className="flex flex-col h-full w-[48%]">
      <Subtitle text="新增设备趋势" />
      <BarChart
        options={options}
        style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
      />
    </div>
  );
};
export default DeviceTrend;

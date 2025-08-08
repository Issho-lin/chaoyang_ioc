/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:28:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 09:03:46
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import * as echarts from "echarts/core";
import { getIndustryTendency } from "@/api/park";
import Box from "@/components/Box";
import LineChart from "@/components/LineChart";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useState } from "react";

const IndustryTendency: React.FC = () => {
  const [data, setData] = useState<{ x: string[]; y: number[] }>({
    x: [],
    y: [],
  });

  useEffect(() => {
    getIndustryTendency().then((res) => {
      setData({
        x: res.map((item) => item.x),
        y: res.map((item) => item.y),
      });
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
        top: '20%',
        left: "5%",
        right: "5%",
        bottom: "10%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: data.x,
        axisLabel: {
          color: "#BCC7D8",
          fontSize: cfz(12)
        },
        axisTick: {
          show: false,
        },
      },
      yAxis: {
        type: "value",
        name: "单位（万元）",
        nameGap: cfz(20),
        nameTextStyle: {
          color: '#BCC7D8',
          fontSize: cfz(12)
        },
        axisLabel: {
          color: '#BCC7D8',
          fontSize: cfz(12)
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(121, 127, 142, 0.38)'
          }
        }
      },
      series: [
        {
          name: "行业增长趋势",
          data: data.y,
          type: "line",
          smooth: false,
          showSymbol: false,
          areaStyle: {
            // color: "#5b9bd5",
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                { offset: 0, color: 'rgba(61, 143, 255, 0.3)' },
                { offset: 1, color: 'rgba(4, 53, 114, 0)' }
              ])
          },
          lineStyle: {
            color: "#63DCFE",
            width: cfz(2),
          },
        },
      ],
    };
  }, [data]);
  return (
    <Box
      title="行业增长趋势"
      style={{ width: pw(347), height: pw(320) }}
    >
      <LineChart options={options} style={{ width: "100%", height: "100%" }} />
    </Box>
  );
};
export default IndustryTendency;

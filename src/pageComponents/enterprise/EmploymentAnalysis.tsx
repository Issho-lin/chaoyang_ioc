/*
 * @Author: linqibin
 * @Date: 2025-07-10 10:23:52
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 17:21:45
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getEmploymentAnalysis } from "@/api/enterprise";
import BarChart from "@/components/BarChart";
import Box from "@/components/Box";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useMemo, useState } from "react";
import * as echarts from 'echarts/core'

const EmploymentAnalysis: React.FC = () => {
  const [data, setData] = useState<ResEmploymentAnalysis[]>([]);
  useEffect(() => {
    getEmploymentAnalysis().then((res) => {
      console.log(res);
      setData(res);
    });
  }, []);
  const x = useMemo(() => {
    return data.map((item) => item.name);
  }, [data]);
  const y = useMemo(() => {
    return data.map((item) => item.value);
  }, [data]);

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
        bottom: "10%",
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
          name: "就业分析",
          data: y,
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
  }, [x, y]);
  return (
    <Box title="就业分析" style={{ width: pw(300), height: pw(290) }}>
      <BarChart options={options} style={{ width: '100%', height: '100%' }} />
    </Box>
  )
};
export default EmploymentAnalysis;

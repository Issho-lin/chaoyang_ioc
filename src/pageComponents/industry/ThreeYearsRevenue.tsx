/*
 * @Author: linqibin
 * @Date: 2025-07-10 11:42:36
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 16:45:34
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getThreeYearsRevenue } from "@/api/industry";
import BarChart from "@/components/BarChart";
import { cfz } from "@/utils";
import * as echarts from "echarts/core";
import { useCallback, useEffect, useMemo, useState } from "react";

const ThreeYearsRevenue = () => {
  const [data, setData] = useState<ResYearsRevenue[]>([]);

  useEffect(() => {
    getThreeYearsRevenue().then((res) => {
      setData(res);
    });
  }, []);

  const x = useMemo(() => {
    return data.map((item) => item.x);
  }, [data]);

  const y = useMemo(() => {
    return data.map((item) => item.y);
  }, [data]);

  const options = useCallback(() => {
    return {
      title: {
        text: "近三年园区营收",
        textStyle: {
          fontSize: cfz(14),
          color: '#FFFFFF'
        },
        x: 'center',
        y: '8%',
      },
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
        top: '35%',
        left: "3%",
        right: "4%",
        bottom: "5%",
        containLabel: true,
      },
      xAxis: {
        type: "category",
        data: x,
        axisLabel: {
          color: '#88A1BA',
          fontSize: cfz(12),
        },
        axisTick: {
          show: false
        },
        axisLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        }
      },
      yAxis: {
        type: "value",
        name: "单位（万元）",
        nameGap: cfz(20),
        nameTextStyle: {
          color: '#88A1BA',
          fontSize: cfz(12)
        },
        axisLabel: {
          color: '#88A1BA',
          fontSize: cfz(12)
        },
        splitLine: {
          lineStyle: {
            color: 'rgba(255, 255, 255, 0.1)'
          }
        },
        splitNumber: 3
      },
      series: [
        {
          data: y,
          type: "bar",
          barWidth: cfz(16),
          showBackground: false,
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(38, 184, 252, 1)' },
              { offset: 1, color: 'rgba(0, 118, 249, 0.53)' }
            ])
          }
        }
      ]
    };
  }, [x, y]);
  return <BarChart options={options} style={{ width: '100%', height: '100%' }} />;
};
export default ThreeYearsRevenue;

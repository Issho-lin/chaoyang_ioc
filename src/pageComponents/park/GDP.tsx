/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:22:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 17:15:31
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import * as echarts from "echarts/core";
import BarChart from "@/components/BarChart";
import { useCallback } from "react";
import { cfz } from "@/utils";

interface IProps {
    x: string[];
    y: number[];
  }

const GDP: React.FC<IProps> = ({ x, y }) => {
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
            top: '25%',
            left: "3%",
            right: "4%",
            bottom: "0",
            containLabel: true,
          },
          xAxis: {
            type: "category",
            data: x,
            axisLabel: {
              color: '#BCC7D8',
              fontSize: cfz(12)
            },
            axisTick: {
              show: false
            }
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
        }
      }, [x, y])
  return (
    <BarChart options={options} style={{ width: '100%', height: '100%' }}/>
  );
}
export default GDP;
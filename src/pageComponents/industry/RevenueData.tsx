/*
 * @Author: linqibin
 * @Date: 2025-07-10 11:43:17
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 16:55:02
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getRevenueData } from "@/api/industry"
import * as echarts from "echarts/core";
import BarChart from "@/components/BarChart"
import Box from "@/components/Box"
import { cfz, pw } from "@/utils"
import { useCallback, useEffect, useState } from "react"

const colors = [
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: 'rgba(0, 162, 255, 1)' },
    { offset: 1, color: 'rgba(17, 102, 255, 0.4)' }
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: 'rgba(71, 221, 245, 1)' },
    { offset: 1, color: 'rgba(51, 221, 248, 0.4)' }
  ]),
  new echarts.graphic.LinearGradient(0, 0, 0, 1, [
    { offset: 0, color: 'rgba(255, 199, 0, 1)' },
    { offset: 1, color: 'rgba(255, 171, 17, 0.26)' }
  ])
]

const RevenueData: React.FC = () => {
    const [data, setData] = useState<ResRevenueData[]>([])
    useEffect(() => {
        getRevenueData().then(res => {
            setData(res)
        })
    }, [])

    const options = useCallback(() => {
      const unit = data?.[0]?.data?.[0]?.unit
      const x = data?.[0]?.data?.map(item => item.name) 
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
          x: "center",
          y: "5%",
          itemWidth: cfz(14),
          itemHeight: cfz(6),
          itemGap: cfz(15),
          textStyle: {
            color: "#FFFFFF",
            fontSize: cfz(14),
          },
        },
        grid: {
          top: '25%',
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
          name: `单位（${unit}）`,
          nameGap: cfz(20),
          nameTextStyle: {
            color: '#88A1BA',
            fontSize: cfz(12),
          },
          axisLabel: {
            color: '#88A1BA',
            fontSize: cfz(12),
          },
          splitLine: {
            lineStyle: {
              color: 'rgba(255, 255, 255, 0.1)'
            }
          },
        },
        series: data?.map((item, index) => ({
          name: `${item.title}年营收`,
            data: item?.data?.map(item => item.value),
            type: "bar",
            barWidth: cfz(10),
            barGap: cfz(1),
            showBackground: false,
            itemStyle: {
              color: colors[index]
            },
        }))
      }; 
    }, [data])
    
    return (
        <Box title="营收数据" style={{ width: pw(557), height: pw(320) }}>
            <BarChart options={options} style={{ width: '100%', height: '100%' }}/>
        </Box>
    )
}

export default RevenueData
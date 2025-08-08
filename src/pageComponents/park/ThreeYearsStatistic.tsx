/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:22:37
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 14:49:03
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:22:37
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-29 17:52:20
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import LineChart from "@/components/LineChart";
import { cfz } from "@/utils";
import { useCallback } from "react";

interface IProps {
  x: string[];
  employmentDensity: number[];
  gdpRatio: number[];
  marketOccupancy: number[];
}

const ThreeYearsStatistic: React.FC<IProps> = ({
  x,
  employmentDensity,
  gdpRatio,
  marketOccupancy,
}) => {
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
        data: ["就业密度", "GDP占比", "市场占有率"],
        top: '10%',
        icon: 'circle',
        itemWidth: 6,
        itemHeight: 6,
        itemGap: 25,
        textStyle: {
            color: '#B5D4F4',
            fontSize: cfz(14),
        }
      },
      grid: {
        top: "25%",
        left: "3%",
        right: "4%",
        bottom: "0",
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
      },
      yAxis: {
        type: "value",
        axisLabel: {
          formatter: "{value}%",
          color: "#BCC7D8",
          fontSize: cfz(12),
        },
        splitLine: {
          lineStyle: {
            color: "rgba(121, 127, 142, 0.38)",
          },
        },
      },
      series: [
        {
          name: "就业密度",
          data: employmentDensity,
          type: "line",
          smooth: true,
          showSymbol: false,
          itemStyle: {
            color: "#1F68E2",
          },
          lineStyle: {
            color: "#1F68E2",
            width: cfz(2),
          },
        },
        {
          name: "GDP占比",
          data: gdpRatio,
          type: "line",
          smooth: true,
          showSymbol: false,
          itemStyle: {
            color: "#44DA83",
          },
          lineStyle: {
            color: "#44DA83",
          },
        },
        {
          name: "市场占有率",
          data: marketOccupancy,
          type: "line",
          smooth: true,
          showSymbol: false,
          itemStyle: {
            color: "#F36823",
          },
          lineStyle: {
            color: "#F36823",
          },
        },
      ],
    };
  }, [employmentDensity, gdpRatio, marketOccupancy, x]);
  return (
    <LineChart options={options} style={{ width: "100%", height: "100%" }} />
  );
};
export default ThreeYearsStatistic;

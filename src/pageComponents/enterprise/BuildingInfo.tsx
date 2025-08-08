import { getBuildingInfo } from "@/api/enterprise";
import { useCallback, useEffect, useMemo, useState } from "react";
// import BuildingType from "../park/BuildingType";
import BarChart from "@/components/BarChart";
import Box from "@/components/Box";
import { cfz, pw } from "@/utils";
import StatisticCard from "@/components/StatisticCard";
import BuildingType from "./BuildingType";
import Subtitle from "@/components/Subtitle";
import * as echarts from "echarts/core";

const BuildingInfo: React.FC = () => {
  const [data, setData] = useState<ResBuildingInfo>({
    statistics: [],
    buildingList: [],
  });

  useEffect(() => {
    getBuildingInfo().then((res) => {
      setData(res);
    });
  }, []);

  const x = useMemo(() => {
    return data.buildingList.map((item) => item.buildingName);
  }, [data.buildingList]);

  const floorNumArr = useMemo(() => {
    return data.buildingList.map((item) => item.floorNum);
  }, [data.buildingList]);

  const enterpriseNumArr = useMemo(() => {
    return data.buildingList.map((item) => item.enterpriseNum);
  }, [data.buildingList]);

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
        top: "25%",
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
          formatter: "{value}%",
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
      legend: {
        top: "5%",
        left: "center",
        itemWidth: cfz(12),
        itemHeight: cfz(6),
        itemGap: cfz(20),
        textStyle: {
          color: "#ffffff",
          fontSize: cfz(12),
        },
      },
      series: [
        {
          name: "楼层数量",
          data: floorNumArr,
          type: "bar",
          barWidth: cfz(10),
          barGap: cfz(0),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(38, 184, 252, 1)' },
              { offset: 1, color: 'rgba(0, 118, 249, 0.53)' }
            ])
          }
        },
        {
          name: "入驻企业数量",
          data: enterpriseNumArr,
          type: "bar",
          barWidth: cfz(10),
          barGap: cfz(0.5),
          itemStyle: {
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: 'rgba(16, 255, 213, 1)' },
              { offset: 1, color: 'rgba(4, 160, 154, 0.37)' }
            ])
          }
        },
      ],
    };
  }, [x, floorNumArr, enterpriseNumArr]);
  return (
    <Box
      title="楼宇概况"
      style={{ width: pw(926), height: pw(295) }}
      contentStyle={{ paddingLeft: pw(18), paddingTop: pw(8) }}
    >
      <div
        className="flex flex-wrap justify-between"
        style={{ width: pw(274) }}
      >
        {data.statistics.map((item, index) => {
          return (
            <StatisticCard
              key={index}
              style={{ width: pw(132), height: pw(110) }}
              {...item}
            />
          );
        })}
      </div>
      <div className="flex" style={{ width: `calc(100% - ${pw(274)})` }}>
        <div className="w-2/4 h-full" style={{ paddingLeft: pw(23) }}>
          <Subtitle text="楼宇类型" />
          <BuildingType />
        </div>
        <div className="w-2/4 h-full"  style={{ paddingLeft: pw(23) }}>
          <Subtitle text="楼宇概况" />
          <BarChart
            options={options}
            style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
          />
        </div>
      </div>
    </Box>
  );
};
export default BuildingInfo;

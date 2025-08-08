/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:23:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 18:12:37
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getBuildingType } from "@/api/park";
import PieChart from "@/components/PieChart";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useState } from "react";

const BuildingType: React.FC<{ showTitle?: boolean }> = ({
}) => {
  const [data, setData] = useState<ResBuildingType[]>([]);
  useEffect(() => {
    getBuildingType().then((res) => {
      setData(res);
    });
  }, []);
  const options = useCallback(() => {
    return {
      tooltip: {
        trigger: "item",
        textStyle: {
          fontSize: cfz(14),
        },
      },
      legend: {
        orient: "vertical",
        right: "15%",
        y: "center",
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        itemGap: cfz(20),
        icon: "circle",
        textStyle: {
          color: "#B5D4F4",
          fontSize: cfz(12),
        },
      },
      color: ["#1F68E2", "#747DF8", "#44DA83", "#F9E419", "#F99219"],
      graphic: [
        {
          type: "image", // 指定为图片类型
          left: "0.6%", // 水平居中
          top: "middle", // 垂直居中
          style: {
            image: "/images/park/pie_bg_2.png", // 图片URL或base64
            width: cfz(160), // 图片宽度
            height: cfz(160), // 图片高度
          },
          z: -1, // 层级置于底层
        },
      ],
      series: [
        {
          name: "楼宇类型",
          type: "pie",
          radius: ["45%", "58%"],
          center: ["28%", "50%"],
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          data,
        },
      ],
    };
  }, [data]);
  return (
    <PieChart options={options} style={{ width: "100%", height: `calc(100% - ${pw(26)})` }} />
  );
};

export default BuildingType;

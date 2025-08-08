/*
 * @Author: linqibin
 * @Date: 2025-07-15 09:55:56
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 15:19:55
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getAlarmCount } from "@/api/equipment";
import PieChart from "@/components/PieChart";
import SmallTabs from "@/components/SmallTabs";
import Subtitle from "@/components/Subtitle";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useState } from "react";

const tabs = [
  { name: "日", value: "day" },
  { name: "月", value: "month" },
  { name: "年", value: "year" },
];

const AlarmCount: React.FC = () => {
  const [dayType, setDayType] = useState("day");
  const [data, setData] = useState<ResAlarmCount>({
    day: [],
    month: [],
    year: [],
  });
  useEffect(() => {
    getAlarmCount().then((res) => {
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
        right: "18%",
        y: "center",
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        itemGap: cfz(15),
        icon: "circle",
        textStyle: {
          color: "#B5D4F4",
          fontSize: cfz(12),
        },
      },
      color: ["#1F68E2", "#44DA83", "#FFE222", "#F36823"],
      graphic: [
        {
          type: "image", // 指定为图片类型
          left: "7%", // 水平居中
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
          name: "告警类型",
          type: "pie",
          radius: ["48%", "60%"],
          center: ["32%", "50%"],
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          data: data[dayType as "day" | "month" | "year"],
        },
      ],
    };
  }, [data, dayType]);
  return (
    <div className="flex flex-col h-full w-[48%] relative">
      <Subtitle text="告警总数" />
      <PieChart
        options={options}
        style={{ width: "100%", height: `calc(100% - ${pw(26)})` }}
      />
      <SmallTabs
        className="absolute left-2/4 -translate-x-2/4"
        style={{ bottom: pw(-10) }}
        tabs={tabs}
        value={dayType}
        onChange={setDayType}
      />
    </div>
  );
};
export default AlarmCount;

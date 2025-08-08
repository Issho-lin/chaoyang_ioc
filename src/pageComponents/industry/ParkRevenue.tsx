/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:31:25
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 09:28:45
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import { getParkRevenue } from "@/api/industry";
import Box from "@/components/Box";
import LabelCard from "@/components/LabelCard";
import { pw } from "@/utils";
import { useEffect, useState } from "react";
import RevenueRatio from "./RevenueRatio";
import ThreeYearsRevenue from "./ThreeYearsRevenue";

const ParkRevenue: React.FC = () => {
  const [data, setData] = useState<ResParkRevenue[]>([]);

  useEffect(() => {
    getParkRevenue().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box
      title="园区营收"
      style={{ width: pw(712), height: pw(320) }}
      contentClass="flex-col"
      contentStyle={{ paddingLeft: 0, paddingRight: 0 }}
    >
      <div className="flex justify-between w-full">
        {data?.map((item, idx) => (
          <LabelCard
            key={idx}
            style={{ width: pw(136), height: pw(67.5) }}
            {...item}
          />
        ))}
      </div>
      <div className="flex" style={{ height: `calc(100% - ${pw(67.5)})` }}>
        <div className="w-[45%]">
          <RevenueRatio />
        </div>
        <div className="w-[55%]">
          <ThreeYearsRevenue />
        </div>
      </div>
    </Box>
  );
};
export default ParkRevenue;

/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:56:25
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 09:39:32
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Box from "@/components/Box";
import Tabs from "@/components/Tabs";
import { pw } from "@/utils";
import { useState } from "react";
import WaterAnalyse from "./WaterAnalyse";
import WaterStatistic from "./WaterStatistic";

const types = [
  { name: "用水分析", value: "analyse" },
  { name: "用水设备统计", value: "statis" },
];

const WaterAnalyseStatistic: React.FC = () => {
  const [type, setType] = useState("analyse");

  return (
    <Box
      title="用水分析"
      style={{ width: pw(662), height: pw(287) }}
      contentClass="relative"
      extraContent={<Tabs tabs={types} value={type} onChange={setType} />}
    >
      {type === "analyse" ? (
        <WaterAnalyse />
      ) : (
        <WaterStatistic />
      )}
    </Box>
  );
};
export default WaterAnalyseStatistic;

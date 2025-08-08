/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:31:25
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 11:34:29
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getParkRevenue } from "@/api/park";
import Box from "@/components/Box";
import LabelCard from "@/components/LabelCard";
import Tabs from "@/components/Tabs";
import { pw } from "@/utils";
import { useEffect, useState } from "react";
import BuildingType from "./BuildingType";
import EnterpriseType from "./EnterpriseType";
import HouseType from "./HouseType";
import HouseStatus from "./HouseStatus";

const tabsData = [
  { value: "1", name: "楼宇概况" },
  { value: "2", name: "企业类型分布" },
  { value: "3", name: "房源分布" },
  { value: "4", name: "房源状态分布" },
];

const ParkRevenue: React.FC = () => {
  const [tab, setTab] = useState("1");
  const [data, setData] = useState<ResParkRevenue[]>([]);
  useEffect(() => {
    getParkRevenue().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box
      title="园区营收"
      style={{ width: pw(750), height: pw(320) }}
      contentStyle={{ padding: `${pw(12)} ${pw(15)}` }}
    >
      <div
        className="flex flex-wrap justify-between"
        style={{ width: pw(302) }}
      >
        {data?.map((item, idx) => (
          <LabelCard
            key={idx}
            style={{ width: pw(145.7), height: pw(67.4), marginBottom: pw(20) }}
            {...item}
          />
        ))}
      </div>
      <div style={{ width: `calc(100% - ${pw(302)})`, marginLeft: pw(4) }}>
        <Tabs
          tabs={tabsData}
          value={tab}
          onChange={setTab}
          style={{
            width: pw(96.7),
            backgroundSize: `${pw(106.7)} ${pw(40)}`,
            marginLeft: pw(6),
            marginBottom: pw(6)
          }}
        />
        {/* <EmploymentCount {...employmentCount} />
        <GDP {...gdp} />
        <ThreeYearsStatistic {...threeYearsData} /> */}
        <div className="w-full" style={{ height: pw(204), width: '100%' }}>
          {tab === '1' && <BuildingType />}
          {tab === '2' && <EnterpriseType />}
          {tab === '3' && <HouseType/>}
          {tab === '4' && <HouseStatus/>}
        </div>
      </div>
    </Box>
  );
};
export default ParkRevenue;

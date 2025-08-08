/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:11:03
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 11:30:10
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:11:03
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-29 16:14:47
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getIndustryOrientation } from "@/api/park";
import { useEffect, useState } from "react";
import EmploymentCount from "./EmploymentCount";
import GDP from "./GDP";
import ThreeYearsStatistic from "./ThreeYearsStatistic";
import Box from "@/components/Box";
import { pw } from "@/utils";
import LabelCard from "@/components/LabelCard";
import Tabs from "@/components/Tabs";

const tabsData = [
  { value: '1', name: '就业人数' },
  { value: '2', name: 'GDP' },
  { value: '3', name: '三年统计' },
]

const IndustryOrientation: React.FC = () => {
  const [tab, setTab] = useState('1')
  const [list, setList] = useState<ResIndustryOrientation["statistics"]>([]);
  const [employmentCount, setEmploymentCount] = useState<{
    x: string[];
    y: number[];
  }>({ x: [], y: [] });
  const [gdp, setGDP] = useState<{ x: string[]; y: number[] }>({
    x: [],
    y: [],
  });
  const [threeYearsData, setThreeYearData] = useState<{
    x: string[];
    employmentDensity: number[];
    gdpRatio: number[];
    marketOccupancy: number[];
  }>({
    x: [],
    employmentDensity: [],
    gdpRatio: [],
    marketOccupancy: [],
  });

  useEffect(() => {
    getIndustryOrientation().then((res) => {
      console.log(res);
      setList(res.statistics);
      setEmploymentCount({
        x: res.employmentCount.map((item) => item.x),
        y: res.employmentCount.map((item) => item.y),
      });
      setGDP({
        x: res.gdp.map((item) => item.x),
        y: res.gdp.map((item) => item.y),
      });
      setThreeYearData({
        x: res.employmentDensity.map((item) => item.x),
        employmentDensity: res.employmentDensity.map((item) => item.y * 100),
        gdpRatio: res.gdpRatio.map((item) => item.y * 100),
        marketOccupancy: res.marketOccupancy.map((item) => item.y * 100),
      });
    });
  }, []);
  return (
    <Box
      title="产业定位"
      style={{ width: pw(673), height: pw(320) }}
      contentStyle={{ padding: `${pw(12)} ${pw(15)}` }}
    >
      <div className="flex flex-wrap justify-between" style={{ width: pw(282) }}>
        {list?.map((item, idx) => (
          <LabelCard key={idx} style={{ width: pw(135.8), height: pw(65.4), marginBottom: pw(20) }} {...item} />
        ))}
      </div>
      <div style={{ width: `calc(100% - ${pw(282)})`, marginLeft: pw(7) }}>
        <Tabs tabs={tabsData} value={tab} onChange={setTab} />
        {/* <EmploymentCount {...employmentCount} />
        <GDP {...gdp} />
        <ThreeYearsStatistic {...threeYearsData} /> */}
        <div className="w-full" style={{ height: pw(210) }}>
          {tab === '1' && <EmploymentCount {...employmentCount} />}
          {tab === '2' && <GDP {...gdp} />}
          {tab === '3' && <ThreeYearsStatistic {...threeYearsData} />}
        </div>
      </div>
    </Box>
  );
};
export default IndustryOrientation;

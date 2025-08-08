/*
 * @Author: linqibin
 * @Date: 2025-07-15 09:25:31
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 17:30:53
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getDeviceOverview, getRealtimeOnline, getWeekOperation } from "@/api/equipment";
import { useEffect, useState } from "react";
import RealTimeOnline from "./RealTimeOnline";
import WeekOperation from "./WeekOperation";
import DeviceType from "./DeviceType";
import DeviceTrend from "./DeviceTrend";
import Box from "@/components/Box";
import { pw } from "@/utils";
import LabelCard from "@/components/LabelCard";

const DeviceOverview: React.FC = () => {
  const [data, setData] = useState<ResDeviceOverview[]>([]);
  useEffect(() => {
    getDeviceOverview().then((res) => {
      setData(res);
    });
  }, []);

  const [realtimeData, setRealTimeData] = useState<ResRealtimeOnline[]>([]);
  useEffect(() => {
    getRealtimeOnline().then((res) => {
      setRealTimeData(res);
    });
  }, []);

  const [weekData, setWeekData] = useState<ResExhaustDeviceStatistic["weeks"]>([])
  useEffect(() => {
    getWeekOperation().then(res => {
      setWeekData(res)
    })
  }, [])
  return (
    <Box title="设备总览" style={{ width: pw(712), height: pw(561) }} contentClass="flex-col" contentStyle={{ padding: `${pw(12)} ${pw(16)} 0` }}>
      <div className="flex justify-between" >
        {data.map((item, index) => {
          return (
            <LabelCard key={index} style={{ width: pw(125.8), height: pw(67.4) }} {...item}/>
          );
        })}
      </div>
      <div style={{ height: pw(206), marginTop: pw(14) }} className="flex w-full justify-between">
        <DeviceType />
        <RealTimeOnline data={realtimeData} />
      </div>
      <div style={{ height: pw(206), marginTop: pw(6) }} className="flex w-full justify-between">
        <DeviceTrend />
        <WeekOperation data={weekData} />
      </div>
    </Box>
  );
};
export default DeviceOverview;

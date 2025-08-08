/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:35:02
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-30 10:47:46
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import Layout from "@/layout";
import ParkRevenue from "@/pageComponents/park/ParkRevenue";
import IndustryOrientation from "@/pageComponents/park/IndustryOrientation";
import ParkOverview from "@/pageComponents/park/ParkOverview";
import { pw } from "@/utils";
import IndustryType from "@/pageComponents/park/IndustryType";
import IndustryTendency from "@/pageComponents/park/IndustryTendency";
import DeviceStatistic from "@/pageComponents/park/DeviceStatistic";
import AlarmDetail from "@/pageComponents/park/AlarmDetail";
import ParkInformation from "@/pageComponents/park/ParkInformation";
import ParkPolicy from "@/pageComponents/park/ParkPolicy";
import Contact from "@/pageComponents/park/Contact";
import SettledProcess from "@/pageComponents/park/SettledProcess";

export default function ParkPage() {
  return (
    <Layout>
      <div className="flex" style={{ padding: `0 ${pw(28)}` }}>
        <ParkOverview />
        <div
          className="flex-1"
          style={{ marginTop: pw(38), marginLeft: pw(26) }}
        >
          <div className="flex justify-between w-full">
            <IndustryOrientation />
            <ParkRevenue />
          </div>
          <div
            className="flex w-full justify-between"
            style={{ marginTop: pw(14) }}
          >
            <IndustryType />
            <IndustryTendency />
            <DeviceStatistic />
            <AlarmDetail />
          </div>
          <div
            className="flex w-full justify-between"
            style={{ marginTop: pw(14) }}
          >
            <ParkInformation />
            <ParkPolicy />
            <Contact />
            <SettledProcess />
          </div>
        </div>
      </div>
    </Layout>
  );
}

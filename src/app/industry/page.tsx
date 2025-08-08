/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:35:13
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 10:44:20
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import Layout from "@/layout";
import AchievementEvent from "@/pageComponents/industry/AchievementEvent";
import BrandBuilding from "@/pageComponents/industry/BrandBuilding";
import IndustryWorth from "@/pageComponents/industry/IndustryWorth";
import ParkRevenue from "@/pageComponents/industry/ParkRevenue";
import RevenueData from "@/pageComponents/industry/RevenueData";
import Scheme from "@/pageComponents/industry/Scheme";
import TaxPaymentData from "@/pageComponents/industry/TaxPaymentData";
import { pw } from "@/utils";

export default function IndustryPage() {
  return (
    <Layout>
      <div className="flex flex-col" style={{ padding: `0 ${pw(28)}` }}>
        <IndustryWorth />
        <div
          className="flex justify-between w-full"
          style={{ marginTop: pw(23) }}
        >
          <ParkRevenue />
          <RevenueData />
          <TaxPaymentData />
        </div>
        <div
          className="flex justify-between w-full"
          style={{ marginTop: pw(17) }}
        >
          <AchievementEvent />
          <Scheme />
          <BrandBuilding />
        </div>
      </div>
    </Layout>
  );
}

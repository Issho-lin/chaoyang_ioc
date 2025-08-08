/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:35:08
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-30 18:01:09
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:35:08
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-30 17:59:57
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import EnterpriseInfo from "@/pageComponents/enterprise/EnterpriseInfo";
import Layout from "@/layout";
import { pw } from "@/utils";
import EnterpriseType from "@/pageComponents/enterprise/EnterpriseType";
import TaxPaymentRanking from "@/pageComponents/enterprise/TaxPaymentRanking";
import RevenueRanking from "@/pageComponents/enterprise/RevenueRanking";
import BuildingInfo from "@/pageComponents/enterprise/BuildingInfo";
import EnterpriseList from "@/pageComponents/enterprise/EnterpriseList";
import EmploymentAnalysis from "@/pageComponents/enterprise/EmploymentAnalysis";
import InnovationAnalysis from "@/pageComponents/enterprise/InnovationAnalysis";
import HouseType from "@/pageComponents/enterprise/HouseType";
import HouseStatus from "@/pageComponents/enterprise/HouseStatus";
import SettledInfo from "@/pageComponents/enterprise/SettledInfo";
import RentSaleInfo from "@/pageComponents/enterprise/RentSaleInfo";

export default function EnterprisePage() {
  return (
    <Layout>
      <div className="flex flex-col" style={{ padding: `0 ${pw(28)}` }}>
        <div
          className="flex justify-between w-full"
          style={{ marginTop: pw(21) }}
        >
          <EnterpriseInfo />
          <EnterpriseType />
          <TaxPaymentRanking />
          <RevenueRanking />
        </div>
        <div
          className="flex justify-between w-full"
          style={{ marginTop: pw(15) }}
        >
          <BuildingInfo />
          <EnterpriseList />
          <EmploymentAnalysis />
          <InnovationAnalysis />
        </div>
        <div
          className="flex justify-between w-full"
          style={{ marginTop: pw(15) }}
        >
          <HouseType/>
          <HouseStatus/>
          <SettledInfo/>
          <RentSaleInfo/>
        </div>
      </div>
    </Layout>
  );
}

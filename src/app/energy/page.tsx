"use client";

import Layout from "@/layout";
import ElectricityAnalyseStatistic from "@/pageComponents/energy/ElectricityAnalyseStatistic";
import EnergyData from "@/pageComponents/energy/EnergyData";
import ExhaustDeviceStatistic from "@/pageComponents/energy/ExhaustDeviceStatistic";
import ExhaustStatistic from "@/pageComponents/energy/ExhaustStatistic";
import FocusDeviceStatistic from "@/pageComponents/energy/FocusDeviceStatistic";
import WaterAnalyseStatistic from "@/pageComponents/energy/WaterAnalyseStatistic";
import { pw } from "@/utils";

export default function EnergyPage() {
  return (
    <Layout>
      <div className="flex flex-col" style={{ padding: `0 ${pw(28)}` }}>
        <EnergyData />
        <div className="flex justify-between" style={{ marginTop: pw(14) }}>
          <ElectricityAnalyseStatistic />
          <WaterAnalyseStatistic />
          <FocusDeviceStatistic />
        </div>
        <div className="flex justify-between" style={{ marginTop: pw(14) }}>
          <ExhaustStatistic />
          <ExhaustDeviceStatistic />
        </div>
      </div>
    </Layout>
  );
}

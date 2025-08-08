/*
 * @Author: linqibin
 * @Date: 2025-04-01 09:35:23
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 15:59:13
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import Layout from "@/layout";
import AlarmDetail from "@/pageComponents/equipment/AlarmDetail";
import AlarmOverview from "@/pageComponents/equipment/AlarmOverview";
import DeviceOverview from "@/pageComponents/equipment/DeviceOverview";
import FocusDeviceMonitor from "@/pageComponents/equipment/FocusDeviceMonitor";
import WorkOrderOverview from "@/pageComponents/equipment/WorkOrderOverview";
import WorkOrderStatistic from "@/pageComponents/equipment/WorkOrderStatistic";
import { pw } from "@/utils";

export default function EquipmentPage() {
  return (
    <Layout>
      <div className="flex flex-col" style={{ padding: `0 ${pw(28)}` }}>
        <div className="flex justify-between" style={{ marginTop: pw(20) }}>
          <DeviceOverview />
          <AlarmOverview />
          <AlarmDetail/>
        </div>
        <div className="flex justify-between" style={{ marginTop: pw(17) }}>
          <FocusDeviceMonitor />
          <WorkOrderOverview />
          <WorkOrderStatistic />
        </div>
      </div>
    </Layout>
  );
}

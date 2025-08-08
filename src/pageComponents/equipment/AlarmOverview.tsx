/*
 * @Author: linqibin
 * @Date: 2025-07-15 11:42:27
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 14:45:45
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Box from "@/components/Box";
import AlarmCount from "./AlarmCount";
import AlarmTrend from "./AlarmTrend";
import AlarmType from "./AlarmType";
import { pw } from "@/utils";

const AlarmOverview: React.FC = () => {
  return (
    <Box title="告警总览" style={{ width: pw(671), height: pw(561) }} contentClass="flex-col justify-between">
      <div className="flex justify-between" style={{ height: pw(227), marginTop: pw(12) }}>
        <AlarmType />
        <AlarmCount />
      </div>
      <div style={{ height: pw(260) }}>
        <AlarmTrend />
      </div>
    </Box>
  );
};
export default AlarmOverview;

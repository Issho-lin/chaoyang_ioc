/*
 * @Author: linqibin
 * @Date: 2025-07-09 17:00:13
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 14:09:12
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getEnterpriseInfo } from "@/api/enterprise";
import Box from "@/components/Box";
import LabelCard from "@/components/LabelCard";
import { pw } from "@/utils";
import { useEffect, useState } from "react";
import EnterpriseScale from "./EnterpriseScale";

const EnterpriseInfo: React.FC = () => {
  const [data, setData] = useState<ResEnterpriseInfo[]>([]);
  useEffect(() => {
    getEnterpriseInfo().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box title="企业信息" style={{ width: pw(651), height: pw(290) }} contentStyle={{ paddingLeft: pw(16), paddingTop: pw(10) }}>
      <div style={{ width: pw(282) }} className="flex flex-wrap justify-between">
        {data.map((item, index) => (
          <LabelCard
            key={index}
            name={item.name}
            value={item.value}
            style={{ width: pw(136), height: pw(67.5) }}
          />
        ))}
      </div>
      <div className="h-full" style={{ width: `calc(100% - ${pw(282)})`, paddingLeft: pw(20) }}>
        <EnterpriseScale />
      </div>
    </Box>
  );
};
export default EnterpriseInfo;

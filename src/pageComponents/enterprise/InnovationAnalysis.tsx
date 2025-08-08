/*
 * @Author: linqibin
 * @Date: 2025-07-10 10:32:37
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 16:20:44
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getInnovationAnalysis } from "@/api/enterprise";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useState } from "react";

const InnovationAnalysis: React.FC = () => {
  const [data, setData] = useState<ResInnovationAnalysis[]>([]);

  useEffect(() => {
    getInnovationAnalysis().then((res) => {
      setData(res);
    });
  }, []);

  return (
    <Box
      title="创新能力分析"
      style={{ width: pw(255), height: pw(290) }}
      contentClass="flex-wrap justify-between items-center"
      contentStyle={{ padding: `${pw(24)} ${pw(22)} 0 ${pw(22)}` }}
    >
      {data.map((item, idx) => (
        <div
          key={idx}
          style={{ width: pw(96), height: pw(91) }}
          className="bg-[url('/images/equipment/device_2.png')] bg-contain bg-no-repeat bg-center"
        >
          <div
            className="text-[#00F1FF] font-[YouSheBiaoTiHei] text-center"
            style={{
              fontSize: pw(24),
              height: pw(14),
              lineHeight: pw(14),
              marginTop: pw(-12),
            }}
          >
            {item.value}{item.unit}
          </div>
          <div
            className="text-white text-center"
            style={{
              fontSize: pw(14),
              height: pw(31),
              lineHeight: pw(16),
              marginTop: pw(8),
            }}
          >
            {item.name}
          </div>
        </div>
      ))}
    </Box>
  );
};
export default InnovationAnalysis;

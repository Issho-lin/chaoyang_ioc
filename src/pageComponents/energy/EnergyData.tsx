/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:55:18
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 09:18:38
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getEnergyData } from "@/api/energy";
import Box from "@/components/Box";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";
import ElectricityUsage from "./ElectricityUsage";
import WaterUsage from "./WaterUsage";

const EnergyData: React.FC = () => {
  const [data, setData] = useState<ResEnergyData[]>([]);
  useEffect(() => {
    getEnergyData().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box
      title="能源数据"
      style={{ width: "100%", height: pw(287), marginTop: pw(15) }}
      contentStyle={{ padding: `${pw(10)} ${pw(14)}` }}
    >
      <div
        style={{ width: pw(926) }}
        className="h-full flex flex-wrap justify-between"
      >
        {data.map((item, idx) => (
          <div
            key={idx}
            style={{
              width: pw(298.2),
              height: pw(103),
              marginBottom: pw(12),
              paddingLeft: pw(30),
            }}
            className="bg-[url('/images/energy/box_bg.png')] bg-contain bg-no-repeat flex items-center"
          >
            <Image
              src={`/images/energy/icon_${idx + 1}.png`}
              width={0}
              height={0}
              style={{ width: pw(40), height: "auto" }}
              alt=""
            />
            <div style={{ marginLeft: pw(43), width: pw(172) }}>
              <div
                className="energy-title-linear font-[YouSheBiaoTiHei] "
                style={{
                  fontSize: pw(18),
                  height: pw(13),
                  lineHeight: pw(13),
                  marginBottom: pw(10),
                }}
              >
                {item.title}
              </div>
              <div
                className="border-[#26A6FF]/[.38] border-dashed w-full h-0"
                style={{ borderTopWidth: pw(1), marginBottom: pw(8) }}
              ></div>
              <div className="flex justify-between w-full">
                {item.data.map((o, i) => (
                  <div key={i}>
                    <div className="flex items-end">
                      <div
                        className="font-[DIN-Bold] text-[#31AFFF] font-bold"
                        style={{
                          fontSize: pw(22),
                          height: pw(17),
                          lineHeight: pw(17),
                        }}
                      >
                        {o.value}
                      </div>
                      <div
                        className="text-white"
                        style={{
                          fontSize: pw(14),
                          marginLeft: pw(10),
                          height: pw(12),
                          lineHeight: pw(12),
                        }}
                      >
                        {o.unit}
                      </div>
                    </div>
                    <div
                      style={{
                        fontSize: pw(14),
                        height: pw(14),
                        lineHeight: pw(14),
                        marginTop: pw(10),
                      }}
                      className="text-white"
                    >
                      {o.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <ElectricityUsage />
      <WaterUsage />
    </Box>
  );
};
export default EnergyData;

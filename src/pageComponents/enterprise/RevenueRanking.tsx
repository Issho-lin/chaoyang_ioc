/*
 * @Author: linqibin
 * @Date: 2025-07-09 17:19:41
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 16:07:09
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getEnterpriseRevenueRankTop5 } from "@/api/enterprise";
import Box from "@/components/Box";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const RevenueRanking: React.FC = () => {
    const [data, setData] = useState<ResEnterpriseRevenueRanking[]>([]);
    useEffect(() => {
      getEnterpriseRevenueRankTop5().then((res) => {
        setData(res);
      });
    }, []);

    const max = useMemo(() => {
      return Math.max(...data.map((item) => Number(item.value)));
    }, [data]);
    return (
      <Box title="企业营收排名TOP5" style={{ width: pw(393), height: pw(290) }} contentClass="flex-col" contentStyle={{ padding: `${pw(10)} ${pw(14)}` }}>
      {data.map((item, index) => {
          return (
            <div key={index} className="w-full" style={{ marginBottom: pw(8) }}>
              <div className="text-white flex items-center">
                <Image
                  src={`/images/enterprise/icon_${(index % 2) + 1}.png`}
                  width={0}
                  height={0}
                  alt=""
                  style={{ width: pw(27.2), height: pw(23.9) }}
                />
                <div style={{ fontSize: pw(15) }}>
                  NO.{String(index + 1)}&nbsp;&nbsp;{item.name}{" "}
                  {/* {item.revenue} */}
                </div>
              </div>
              <div className="flex justify-between items-center w-full">
                <div
                  style={{ width: pw(267.9), height: pw(4.1) }}
                  className="bg-[#0E2E4D]"
                >
                  <div
                    className="h-full relative"
                    style={{
                      width: `${(Number(item.value) / max) * 100}%`,
                      background:
                        index % 2 === 1
                          ? "linear-gradient(to right, rgba(0, 234, 255, 0), rgba(0, 234, 255, 1))"
                          : "linear-gradient(to right, rgba(0, 132, 255, 0), rgba(0, 132, 255, 1))",
                    }}
                  >
                    <div
                      className={`absolute right-[0] top-2/4 -translate-y-2/4 translate-x-2/4 flex justify-center items-center border-solid ${
                        index % 2 === 1
                          ? "border-[#8EFFCE]/[0.1]"
                          : "border-[#A5E8FF]/[0.1]"
                      } rounded-full`}
                      style={{
                        width: pw(28),
                        height: pw(28),
                        borderWidth: pw(3),
                      }}
                    >
                      <div
                        className={`rounded-full ${
                          index % 2 === 1
                            ? "bg-[#8EFFCE]/[0.1]"
                            : "bg-[#A5E8FF]/[0.1]"
                        } flex justify-center items-center`}
                        style={{ width: pw(18), height: pw(18) }}
                      >
                        <div
                          className={`rounded-full ${
                            index % 2 === 1 ? "bg-[#8EFFCE]" : "bg-[#A5E8FF]"
                          }`}
                          style={{ width: pw(8), height: pw(8) }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex text-white relative -translate-y-2/4" style={{ height: pw(13), lineHeight: pw(13) }}>
                    <div className="font-[DIN] font-bold italic relative" style={{ fontSize: pw(18), marginRight: pw(5) }}>
                      {item.value}
                      <div className="absolute bg-[#00EAFF] right-0" style={{ width: pw(16), height: pw(2), bottom: pw(-8) }}></div>
                    </div>
                    <div className="italic" style={{ fontSize: pw(14) }}>{item.unit}</div>
                  </div>
              </div>
            </div>
          );
        })}
    </Box>
    );
}
export default RevenueRanking;
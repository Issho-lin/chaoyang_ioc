/*
 * @Author: linqibin
 * @Date: 2025-07-10 11:30:46
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 09:21:54
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getIndustryWorth } from "@/api/industry";
import { pw } from "@/utils";
import { useEffect, useState } from "react";

const IndustryWorth: React.FC = () => {
  const [data, setData] = useState<ResIndustryWorth[]>([]);

  useEffect(() => {
    getIndustryWorth().then((res) => {
      setData(res);
    });
  }, []);

  return (
    <div className="w-full" style={{ paddingTop: pw(14) }}>
      <div
        style={{ height: pw(9.1) }}
        className="w-full bg-contain bg-no-repeat bg-center bg-[url('/images/industry/title_line.png')] flex justify-center items-center m-auto"
      >
        <div
          className="text-[#EBFBFF] font-[YouSheBiaoTiHei]"
          style={{ fontSize: pw(24) }}
        >
          产业价值
        </div>
      </div>
      <div
        className="flex w-full justify-between bg-[url('/images/industry/worth_bg.png')] bg-contain bg-no-repeat"
        style={{ marginTop: pw(93), height: pw(133), paddingLeft: pw(94), paddingRight: pw(94) }}
      >
        {data.map((item, index) => (
          <div key={index} className="flex flex-col justify-center items-center" style={{ marginTop: pw(-90) }}>
            <div className="flex">
              {item.data.map((o, i) => (
                <div
                  key={i}
                  className="flex flex-col justify-start items-center bg-[url('/images/industry/device.png')] bg-contain bg-no-repeat bg-bottom"
                  style={{ width: pw(223), height: pw(159) }}
                >
                  <span className={`font-bold ${index === 0 ? 'text-white' : index === 1 ? 'text-[#FFDA68]' : 'text-[#4BE6FD]'} flex items-center`} style={{ fontSize: pw(30) }}>
                    {o.value}
                    <span className="text-[#9AB9E5] font-normal" style={{ fontSize: pw(15), marginLeft: pw(8) }}>{o.unit}</span>
                  </span>
                  <span className="text-[#9AB9E5]" style={{ fontSize: pw(15) }}>{o.name}</span>
                </div>
              ))}
            </div>
            <div className="text-[#EBFBFF] flex justify-center items-center" style={{ transform: `translateY(${pw(-15)})` }}>
              <div className="border-[#63DCFE] border-solid opacity-[0.67] relative -top-[40%]" style={{ width: index === 2 ? pw(180) : pw(88.5), height: pw(19.5), borderLeftWidth: pw(1), borderBottomWidth: pw(1) }}></div>
              <div style={{ padding: `0 ${pw(10)}`, fontSize: pw(18) }}>{item.title}</div>
              <div className="border-[#63DCFE] border-solid opacity-[0.67] relative -top-[40%]" style={{ width: index === 2 ? pw(180) : pw(88.5), height: pw(19.5), borderRightWidth: pw(1), borderBottomWidth: pw(1) }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default IndustryWorth;

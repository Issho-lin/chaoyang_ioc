/*
 * @Author: linqibin
 * @Date: 2025-07-09 09:23:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 14:14:01
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getParkPlanning } from "@/api/park";
import { useEffect, useState } from "react";
import { Title } from "./ParkOverview";
import { pw } from "@/utils";
import Image from "next/image";

const ParkPlanning: React.FC = () => {
  const [data, setData] = useState<ResParkPlanning[]>();
  useEffect(() => {
    getParkPlanning().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <div style={{ marginBottom: pw(30) }}>
      <Title src="/images/park/title_2.png" />
      <ul
        className="grid grid-cols-2"
        style={{ paddingLeft: pw(32), paddingRight: pw(32), marginTop: pw(26) }}
      >
        {data?.map((item, idx) => (
          <li key={idx} className="flex items-center" style={{ margin: `0 ${pw(4)}` }}>
            <Image
              src={`/images/park/icon_${idx < 3 ? 1 : 2}.png`}
              alt={item.name}
              width={0}
              height={0}
              style={{
                width: pw(68.7),
                height: pw(79.6),
              }}
            />
            <div style={{ marginLeft: pw(-8) }}>
              <div
                className="bg-contain bg-no-repeat bg-[url('/images/park/label_bg.png')] flex items-center justify-center"
                style={{ width: pw(98), height: pw(31) }}
              >
                <span
                  className="text-white font-[DIN] font-bold name-linear"
                  style={{ fontSize: pw(19) }}
                >
                  {item.value}
                </span>
                {!!item.unit && <span className="text-white" style={{ fontSize: pw(14), marginLeft: pw(6) }}>{item.unit}</span>}
              </div>
              <div className="text-white text-center" style={{ fontSize: pw(14), marginTop: pw(4) }}>{item.name}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default ParkPlanning;

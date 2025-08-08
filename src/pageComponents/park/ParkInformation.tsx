/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:30:28
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-07 08:42:06
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getParkInformation } from "@/api/park";
import Box from "@/components/Box";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

const ParkInformation: React.FC = () => {
  const [data, setData] = useState<ResParkInformation[]>([]);
  useEffect(() => {
    getParkInformation().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box
      title="园区资讯"
      style={{ width: pw(348), height: pw(211) }}
      contentStyle={{ padding: `${pw(18)} ${pw(8)} 0` }}
    >
      <div
        className="w-full overflow-y-auto scroll-bar-0"
        style={{ height: `calc(100% - ${pw(8)})` }}
      >
        {data.map((item, index) => {
          return (
            <a
              key={index}
              href={item.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#0e2546] flex items-center text-white/[0.63] w-full truncate"
              style={{
                fontSize: pw(14),
                height: pw(40),
                marginBottom: pw(2),
                paddingLeft: pw(7),
              }}
            >
              <Image
                src="/images/park/list_icon.png"
                width={0}
                height={0}
                alt=""
                style={{ width: pw(18.8), height: pw(12.8) }}
              />
              <div
                className="truncate"
                style={{ width: `calc(100% - ${pw(32.8)})`, marginLeft: pw(7) }}
              >
                {item.content}
              </div>
            </a>
          );
        })}
      </div>
    </Box>
  );
};
export default ParkInformation;

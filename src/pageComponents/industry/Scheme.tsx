/*
 * @Author: linqibin
 * @Date: 2025-07-10 16:06:22
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 11:18:01
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getScheme } from "@/api/industry";
import Box from "@/components/Box";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

const Scheme: React.FC = () => {
  const [data, setData] = useState<ResScheme[]>([]);
  useEffect(() => {
    getScheme().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box
      title="明星方案"
      style={{ width: pw(348), height: pw(288) }}
      contentStyle={{ padding: `${pw(14)} ${pw(8)} 0` }}
    >
      <ul className="w-full overflow-y-auto scroll-bar-0" style={{ height: `calc(100% - ${pw(8)})` }}>
        {data.map((item, index) => {
          return (
            <li
              key={index}
              className="bg-[#0e2546] flex items-center justify-between text-white/[0.63] w-full"
              style={{
                fontSize: pw(14),
                height: pw(40),
                marginBottom: pw(3),
                paddingLeft: pw(7),
                paddingRight: pw(36)
              }}
            >
              <div className="flex items-center" style={{ width: `calc(100% - ${pw(76)})` }}>
                <Image
                  src="/images/park/list_icon.png"
                  width={0}
                  height={0}
                  alt=""
                  style={{ width: pw(18.8), height: pw(12.8) }}
                />
                <div
                  className="truncate"
                  style={{
                    width: `calc(100% - ${pw(32.8)})`,
                    marginLeft: pw(7),
                  }}
                >
                  {item.name}
                </div>
              </div>
              <a download href={item.url} className="text-[#1EADFF]">下载</a>
            </li>
          );
        })}
      </ul>
    </Box>
  );
};
export default Scheme;

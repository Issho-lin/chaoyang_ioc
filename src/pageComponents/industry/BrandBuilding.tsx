/*
 * @Author: linqibin
 * @Date: 2025-07-10 16:11:24
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 11:18:15
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getBrandBuilding } from "@/api/industry";
import Box from "@/components/Box";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

const BrandBuilding: React.FC = () => {
  const [data, setData] = useState<ResBrandBuilding[]>([]);

  useEffect(() => {
    getBrandBuilding().then((res) => {
      setData(res);
    });
  }, []);

  return (
    <Box
      title="品牌建设"
      style={{ width: pw(348), height: pw(288) }}
      contentStyle={{ padding: `${pw(18)} ${pw(8)} 0` }}
    >
      <div className="w-full overflow-y-auto scroll-bar-0" style={{ height: `calc(100% - ${pw(8)})` }}>
        {data.map((item, index) => {
          return (
            <a
              href={item.linkUrl}
              target="_blank"
              rel="noopener noreferrer"
              key={index}
              className="bg-[#0e2546] flex items-center text-white/[0.63] w-full truncate"
              style={{
                fontSize: pw(14),
                height: pw(40),
                marginBottom: pw(3),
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

export default BrandBuilding;

/*
 * @Author: linqibin
 * @Date: 2025-07-14 11:57:27
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 14:16:30
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getFocusDeviceStatistic } from "@/api/energy";
import Box from "@/components/Box";
import Carousel from "@/components/Carousel";
import { pw } from "@/utils";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const FocusDeviceStatistic: React.FC = () => {
  const [data, setData] = useState<ResFocusDeviceStatistic[][]>([]);

  const chunkArray = useCallback(
    (arr: ResFocusDeviceStatistic[]) =>
      arr.reduce((acc: ResFocusDeviceStatistic[][], cur, i) => {
        if (i % 4 === 0) acc.push(arr.slice(i, i + 4));
        return acc;
      }, []),
    []
  );

  useEffect(() => {
    getFocusDeviceStatistic().then((res) => {
      setData(chunkArray(res));
    });
  }, [chunkArray]);
  return (
    <Box
      title="重点能耗设备统计（kw.h）"
      style={{ width: pw(508), height: pw(287) }}
    >
      {data.length > 0 && (
        <Carousel>
          {data.map((list, index) => (
            <div
              key={index}
              className="flex flex-wrap justify-between"
              style={{ padding: `${pw(8)} ${pw(18)}` }}
            >
              {list.map((item, i) => (
                <div
                  key={i}
                  style={{
                    width: pw(224.5),
                    height: pw(102.5),
                    paddingLeft: pw(12),
                    marginBottom: pw(12)
                  }}
                  className="bg-[url('/images/energy/box_bg_2.png')] bg-contain bg-no-repeat bg-center flex items-center"
                >
                  <Image
                    src={`/api/images?name=${item.icon}`}
                    alt=""
                    width={0}
                    height={0}
                    style={{ width: pw(78), height: pw(78) }}
                  />
                  <div style={{ marginLeft: pw(37) }}>
                    <div
                      className="font-[YouSheBiaoTiHei] text-white"
                      style={{
                        fontSize: pw(17),
                        height: pw(13),
                        lineHeight: pw(13),
                        marginTop: pw(2),
                        marginBottom: pw(20),
                      }}
                    >
                      {item.deviceName}
                    </div>
                    <div
                      className="text-white flex"
                      style={{ fontSize: pw(13), marginBottom: pw(6) }}
                    >
                      <span>总能耗：</span>
                      <span>{item.totalUsage}</span>
                    </div>
                    <div className="text-white" style={{ fontSize: pw(13) }}>
                      <span>月均能耗：</span>
                      <span>{item.monthUsage}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </Carousel>
      )}
    </Box>
  );
};
export default FocusDeviceStatistic;

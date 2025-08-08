/*
 * @Author: linqibin
 * @Date: 2025-07-15 14:43:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 11:58:16
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getFocusDeviceStatus } from "@/api/equipment";
import Box from "@/components/Box";
import Carousel from "@/components/Carousel";
import { pw } from "@/utils";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

const FocusDeviceMonitor: React.FC = () => {
  const [data, setData] = useState<ResFocusDeviceStatus[][]>([]);

  const chunkArray = useCallback(
    (arr: ResFocusDeviceStatus[]) =>
      arr.reduce((acc: ResFocusDeviceStatus[][], cur, i) => {
        if (i % 2 === 0) acc.push(arr.slice(i, i + 2));
        return acc;
      }, []),
    []
  );

  useEffect(() => {
    getFocusDeviceStatus().then((res) => {
      setData(chunkArray(res));
    });
  }, [chunkArray]);

  return (
    <Box
      title="重点设备监控"
      style={{ width: pw(323), height: pw(337) }}
      contentStyle={{ padding: `${pw(20)} ${pw(20)} ${pw(10)}` }}
    >
      {data.length > 0 && (
        <Carousel>
          {data.map((list, index) => (
            <div key={index} className="flex flex-col">
              {list.map((item, i) => (
                <div
                  key={i}
                  className="bg-[url('/images/equipment/monitor_bg.png')] bg-contain bg-no-repeat flex"
                  style={{
                    width: pw(240),
                    height: pw(110),
                    marginBottom: pw(16),
                  }}
                >
                  <div style={{ paddingLeft: pw(13), paddingTop: pw(13) }}>
                    <Image
                      src={`/api/images?name=${item.icon}`}
                      alt=""
                      width={0}
                      height={0}
                      style={{ width: pw(84), height: pw(84) }}
                    />
                  </div>
                  <div
                    className="flex flex-col text-white"
                    style={{ fontSize: 14 }}
                  >
                    <div
                      className="font-[YouSheBiaoTiHei]"
                      style={{
                        fontSize: pw(18),
                        paddingLeft: pw(40),
                        paddingTop: pw(6),
                        marginBottom: pw(20),
                      }}
                    >
                      {item.deviceName}
                    </div>
                    <div style={{ fontSize: pw(14), paddingLeft: pw(40) }}>
                      <span>在线状态：</span>
                      <span>{item.status}</span>
                    </div>
                    <div style={{ fontSize: pw(14), paddingLeft: pw(40) }}>
                      <span>告警数量：</span>
                      <span>{item.alarmCount}</span>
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
export default FocusDeviceMonitor;

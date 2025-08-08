/*
 * @Author: linqibin
 * @Date: 2025-07-10 11:07:51
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 15:11:07
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getSettledInfo } from "@/api/enterprise";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useMemo, useState } from "react";

const SettledInfo: React.FC = () => {
  const [data, setData] = useState<ResSettledInfo[]>([]);
  useEffect(() => {
    getSettledInfo().then((res) => {
      setData(res);
    });
  }, []);

  const columns = useMemo(() => {
    return [
      {
        title: "楼栋名称",
        key: "buildingName",
        flex: "flex-1",
      },
      {
        title: "企业名称",
        key: "enterpriseName",
      },
      {
        title: "单元名称",
        key: "unitName",
        flex: "flex-1",
      },
      {
        title: "是否投产",
        key: "isProduction",
        flex: "flex-1",
      },
    ];
  }, []);

  return (
    <Box
      title="入驻企业信息"
      style={{ width: pw(472), height: pw(300) }}
      contentStyle={{ padding: pw(14) }}
    >
      <div style={{ fontSize: pw(14) }} className="text-white w-full">
        <div
          className="flex items-center bg-[#1E59A2]/30"
          style={{ height: pw(41), marginBottom: pw(2) }}
        >
          {columns.map((item) => (
            <div
              key={item.key}
              className={`${item.flex ? item.flex : ""} text-center`}
              style={{ width: item.flex ? "" : pw(180) }}
            >
              {item.title}
            </div>
          ))}
        </div>
        <div
          className="overflow-auto scroll-bar-0"
          style={{ height: pw(300 - 116) }}
        >
          {data.map((item, index) => (
            <div
              key={index}
              className="flex items-center bg-[#1E59A2]/20"
              style={{ height: pw(41), marginBottom: pw(2) }}
            >
              {columns.map((col) => (
                <div
                  key={col.key}
                  title={
                    col.key === "enterpriseName" ? item[col.key as never] : ""
                  }
                  className={`${col.flex ? col.flex : ""} text-center truncate`}
                  style={{ width: col.flex ? "" : pw(220) }}
                >
                  {col.key === "status" ? (
                    <span
                      className="text-[#FFA00A] bg-[#FFA00A]/20 border-[#FFA00A] border-solid"
                      style={{
                        padding: `${pw(6)} ${pw(14)}`,
                        borderWidth: pw(1),
                        borderRadius: pw(4),
                      }}
                    >
                      {item[col.key as never]}
                    </span>
                  ) : (
                    item[col.key as never]
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Box>
  );
};
export default SettledInfo;

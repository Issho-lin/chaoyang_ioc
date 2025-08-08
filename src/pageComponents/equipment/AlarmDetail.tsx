/*
 * @Author: linqibin
 * @Date: 2025-07-15 14:29:49
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 10:44:06
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { getAlarmDetail } from "@/api/equipment";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useMemo, useState } from "react";

const AlarmDetail: React.FC = () => {
  const [data, setData] = useState<ResEquipAlarmDetail>({
    statistic: [],
    list: [],
  });
  useEffect(() => {
    getAlarmDetail().then((res) => {
      setData(res);
    });
  }, []);

  const columns = useMemo(() => {
    return [
      {
        title: "序号",
        key: "index",
      },
      {
        title: "告警时间",
        key: "alarmTime",
      },
      {
        title: "告警等级",
        key: "alarmLevel",
      },
      {
        title: "告警内容",
        key: "alarmContent",
      },
      {
        title: "处理状态",
        key: "alarmStatus",
      },
    ];
  }, []);

  const dataSource = useMemo(() => {
    return data.list.map((item, index) => ({
      index: index + 1,
      ...item,
    }));
  }, [data.list]);

  const [searchKey, setSearchKey] = useState('')
  const [searchVal, setSearchVal] = useState('')

  const showList = useMemo(() => {
    if (!searchVal) {
      return dataSource
    }
    return dataSource.filter((item) => {
      return item.alarmContent.includes(searchVal)
    })
  }, [dataSource, searchVal])
  return (
    <Box
      title="当日告警详情"
      style={{ width: pw(445), height: pw(561) }}
      contentClass="flex-col"
      contentStyle={{ paddingLeft: pw(14), paddingRight: pw(14) }}
    >
      <div
        className="flex justify-between"
        style={{ marginTop: pw(10), marginBottom: pw(13) }}
      >
        {data.statistic.map((item, index) => (
          <div
            key={index}
            className="bg-[url('/images/equipment/device_1.png')] bg-center bg-no-repeat flex flex-col justify-start items-center"
            style={{
              width: pw(132),
              height: pw(112),
              backgroundSize: `${pw(142)} ${pw(122)}`,
              paddingTop: pw(16),
            }}
          >
            <div
              className="text-[#00F1FF] font-[YouSheBiaoTiHei]"
              style={{ fontSize: pw(24), height: pw(14), lineHeight: pw(14) }}
            >
              {item.value}
            </div>
            <div
              className="text-white"
              style={{
                fontSize: pw(14),
                height: pw(13),
                lineHeight: pw(13),
                marginTop: pw(10),
              }}
            >
              {item.name}
            </div>
          </div>
        ))}
      </div>
      <div
        className="w-full flex items-center border-[#0A5ED1] border-solid"
        style={{ height: pw(41), borderWidth: pw(1), marginBottom: pw(10) }}
      >
        <input
          className="outline-none h-full flex-1 bg-[#153157] text-white"
          type="text"
          placeholder="请输入告警内容查询"
          style={{ paddingLeft: pw(21), fontSize: pw(14) }}
          value={searchKey}
          onChange={(e) => setSearchKey(e.target.value)}
        />
        <button
          className="text-white cursor-pointer h-full bg-[#1E59A2]"
          style={{ width: pw(93.8), fontSize: pw(14) }}
          onClick={() => setSearchVal(searchKey)}
        >
          查询
        </button>
      </div>
      <div style={{ fontSize: pw(14) }} className="text-white">
        <div
          className="flex items-center bg-[#1E59A2]/30"
          style={{ height: pw(41), marginBottom: pw(2) }}
        >
          {columns.map((item) => (
            <div key={item.key} className="flex-1 text-center">
              {item.title}
            </div>
          ))}
        </div>
        <div className="overflow-auto scroll-bar-0" style={{ height: pw(515 - 240) }}>
          {showList.map((item) => (
            <div
              key={item.index}
              className="flex items-center bg-[#1E59A2]/20"
              style={{ height: pw(41), marginBottom: pw(2) }}
            >
              {columns.map((col) => (
                <div key={col.key} className="flex-1 text-center">
                  {col.key === "alarmLevel" ? (
                    <span
                      className={`border-solid ${item[col.key] === '严重' ? 'text-[#FF2E2E] bg-[#FF2E2E]/20 border-[#FF2E2E]' : 'text-[#FFA00A] bg-[#FFA00A]/20 border-[#FFA00A]'}`}
                      style={{ padding: `${pw(6)} ${pw(14)}`, borderWidth: pw(1), borderRadius: pw(4) }}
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
export default AlarmDetail;

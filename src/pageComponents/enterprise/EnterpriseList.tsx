/*
 * @Author: linqibin
 * @Date: 2025-07-10 09:37:24
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 14:24:03
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getEnterpriseList } from "@/api/enterprise";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useMemo, useState } from "react";

const EnterpriseList: React.FC = () => {
  const [data, setData] = useState<ResEnterpriseList[]>([]);

  useEffect(() => {
    getEnterpriseList().then((res) => {
      setData(res);
    });
  }, []);

  const columns = useMemo(() => {
    return [
      {
        title: "企业名称",
        key: "enterpriseName",
        flex: 'flex-2'
      },
      {
        title: "企业规模",
        key: "scale",
        flex: 'flex-1'
      },
      // {
      //   title: "企业位置",
      //   key: "position",
      //   flex: 'flex-1'
      // },
    ];
  }, []);

  const dataSource = useMemo(() => {
    return data.map((item, idx) => {
      return {
        index: idx + 1,
        ...item,
      };
    });
  }, [data]);

  const [searchKey, setSearchKey] = useState('')
  const [searchVal, setSearchVal] = useState('')

  const showList = useMemo(() => {
    if (!searchVal) {
      return dataSource
    }
    return dataSource.filter((item) => {
      return item.enterpriseName.includes(searchVal)
    })
  }, [dataSource, searchVal])

  return (
    <Box title="企业名录" style={{ width: pw(351), height: pw(290) }} contentStyle={{ padding: pw(10) }} contentClass="flex-col">
      <div
          className="w-full flex items-center border-[#0A5ED1] border-solid"
          style={{ height: pw(41), borderWidth: pw(1), marginBottom: pw(10) }}
        >
          <input
            className="outline-none h-full flex-1 bg-[#153157] text-white"
            type="text"
            placeholder="请输入企业名称查询"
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
              <div key={item.key} className={`${item.flex} text-center`}>
                {item.title}
              </div>
            ))}
          </div>
          <div className="overflow-auto scroll-bar-0" style={{ height: pw(290 - 160) }}>
            {showList.map((item) => (
              <div
                key={item.index}
                className="flex items-center bg-[#1E59A2]/20"
                style={{ height: pw(41), marginBottom: pw(2) }}
              >
                {columns.map((col) => (
                  <div key={col.key} className={`${col.flex} text-center`}>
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
export default EnterpriseList;

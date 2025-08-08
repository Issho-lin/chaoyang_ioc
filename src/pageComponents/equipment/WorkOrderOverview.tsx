import { getWorkOrderOverview } from "@/api/equipment";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useMemo, useState } from "react";

const WorkOrderOverview: React.FC = () => {
  const [data, setData] = useState<ResWorkOrderOverview>({
    statistic: [],
    list: [],
  });
  useEffect(() => {
    getWorkOrderOverview().then((res) => {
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
        title: "工单时间",
        key: "time",
      },
      {
        title: "工单内容",
        key: "content",
      },
      {
        title: "处理状态",
        key: "status",
      },
    ];
  }, []);

  const dataSource = useMemo(() => {
    return data.list.map((item, index) => ({
      index: index + 1,
      ...item,
    }));
  }, [data.list]);

  const [searchKey, setSearchKey] = useState("");
  const [searchVal, setSearchVal] = useState("");

  const showList = useMemo(() => {
    if (!searchVal) {
      return dataSource;
    }
    return dataSource.filter((item) => {
      return item.content.includes(searchVal);
    });
  }, [dataSource, searchVal]);
  return (
    <Box
      title="工单总览"
      style={{ width: pw(663), height: pw(337) }}
      contentStyle={{ padding: pw(16) }}
      contentClass="justify-between"
    >
      <div
        style={{
          width: pw(226),
          height: pw(257),
          borderImage:
            "linear-gradient(0deg, rgba(29, 149, 250, 0.6), rgba(24, 102, 211, 0.6)) 10 10",
          boxShadow: `inset 0 0 ${pw(15)} rgba(60, 126, 255, 0.41)`,
          borderWidth: pw(1),
          padding: `${pw(26)} ${pw(10)} 0`,
        }}
        className="flex flex-wrap justify-between items-center"
      >
        {data.statistic.map((item, index) => (
          <div
            key={index}
            style={{ width: pw(96), height: pw(91) }}
            className="bg-[url('/images/equipment/device_2.png')] bg-contain bg-no-repeat bg-center"
          >
            <div
              className="text-[#00F1FF] font-[YouSheBiaoTiHei] text-center"
              style={{
                fontSize: pw(24),
                height: pw(14),
                lineHeight: pw(14),
                marginTop: pw(-12),
              }}
            >
              {item.value}
            </div>
            <div
              className="text-white text-center"
              style={{
                fontSize: pw(14),
                height: pw(13),
                lineHeight: pw(13),
                marginTop: pw(8),
              }}
            >
              {item.name}
            </div>
          </div>
        ))}
      </div>
      <div style={{ width: pw(392) }}>
        <div
          className="w-full flex items-center border-[#0A5ED1] border-solid"
          style={{ height: pw(41), borderWidth: pw(1), marginBottom: pw(10) }}
        >
          <input
            className="outline-none h-full flex-1 bg-[#153157] text-white"
            type="text"
            placeholder="请输入工单内容"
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
          <div
            className="overflow-auto scroll-bar-0"
            style={{ height: pw(257 - 90) }}
          >
            {showList.map((item) => (
              <div
                key={item.index}
                className="flex items-center bg-[#1E59A2]/20"
                style={{ height: pw(41), marginBottom: pw(2) }}
              >
                {columns.map((col) => (
                  <div key={col.key} className="flex-1 text-center">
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
      </div>
    </Box>
  );
};
export default WorkOrderOverview;

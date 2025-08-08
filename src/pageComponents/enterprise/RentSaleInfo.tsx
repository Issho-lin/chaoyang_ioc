import { getRentSaleInfo } from "@/api/enterprise";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useMemo, useState } from "react";

const RentSaleInfo: React.FC = () => {
  const [data, setData] = useState<ResRentOrSale[]>([]);
  useEffect(() => {
    getRentSaleInfo().then((res) => {
      setData(res);
    });
  }, []);

  const columns = useMemo(() => {
    return [
      {
        title: "楼栋名称",
        key: "buildingName",
      },
      {
        title: "单元名称",
        key: "unitName",
      },
      {
        title: "租售信息",
        key: "rentOrSale",
      },
    ];
  }, []);

  return (
    <Box
      title="租售信息"
      style={{ width: pw(476), height: pw(300) }}
      contentStyle={{ padding: pw(14) }}
    >
      <div style={{ fontSize: pw(14) }} className="text-white w-full">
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
          style={{ height: pw(300 - 116) }}
        >
          {data.map((item, index) => (
            <div
              key={index}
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
    </Box>
  );
};
export default RentSaleInfo;

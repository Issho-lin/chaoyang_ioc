import { getSettledProcess } from "@/api/park";
import Box from "@/components/Box";
import LabelCard from "@/components/LabelCard";
import { pw } from "@/utils";
import Image from "next/image";
import React from "react";
import { useEffect, useMemo, useState } from "react";

const SettledProcess = () => {
  const [data, setData] = useState<ResSettledProcess[]>([]);
  useEffect(() => {
    getSettledProcess().then((res) => {
      setData(res);
    });
  }, []);

  const list = useMemo(() => {
    if (!data?.length) {
      return [];
    }
    const arr = data.sort((a, b) => Number(a.order) - Number(b.order));
    return arr.reduce((acc, item, index) => {
      const chunkIndex = Math.floor(index / 2);
      if (!acc[chunkIndex]) acc[chunkIndex] = []; // 初始化子数组
      acc[chunkIndex].push(item);
      return acc;
    }, [] as (typeof arr)[]);
  }, [data]);

  return (
    <Box
      title="入驻流程"
      style={{ width: pw(347), height: pw(211) }}
      contentClass="justify-center items-center"
    >
      <div>
        {list.map((item, index) => (
          <React.Fragment key={index}>
            <div
              className={`flex ${
                index % 2 === 1 ? "flex-row-reverse" : "flex-row"
              }`}
            >
              {item.map((o, i) => (
                <React.Fragment key={o.order}>
                  <LabelCard
                    style={{
                      width: pw(130.2),
                      height: pw(56.2),
                      fontSize: pw(14)
                    }}
                    className="flex items-center justify-center w-full h-full text-white"
                  >
                    {o.content}
                  </LabelCard>
                  {i === 0 && (
                    <Image
                      src="/images/park/arrow.png"
                      className={`${index % 2 === 1 ? "rotate-180" : ""}`}
                      alt=""
                      width={0}
                      height={0}
                      style={{ width: pw(50), height: pw(55) }}
                    />
                  )}
                </React.Fragment>
              ))}
            </div>
            {index !== list.length - 1 && (
              <div className={`flex ${index % 2 === 0 ? 'justify-end' : 'justify-start'}`} style={{ height: pw(35) }}>
                <div style={{  width: pw(130.2), marginTop: pw(-8) }} className="flex justify-center">
                  <Image
                    src="/images/park/arrow.png"
                    className="rotate-90"
                    alt=""
                    width={0}
                    height={0}
                    style={{ width: pw(50), height: pw(50) }}
                  />
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    </Box>
  );
};
export default SettledProcess;

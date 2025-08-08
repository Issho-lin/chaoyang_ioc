/*
 * @Author: linqibin
 * @Date: 2025-08-07 09:25:50
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-08 09:21:33
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const Templates: React.FC = () => {
  const [data, setData] = useState<{ fileName: string; filePath: string }[]>(
    []
  );
  useEffect(() => {
    fetch("/api/get_templates").then(async (res) => {
      setData(await res.json());
    });
  }, []);
  return (
    <div className="p-[20px] h-screen overflow-y-auto relative bg-white z-9">
      {data.map((item, index) => {
        return (
          <div
            key={index}
            className="flex items-center justify-between border-b-[1px] border-b-[#e5e5e5] p-[10px] hover:bg-[#f5f5f5]"
          >
            <div className="flex items-center">
              <div className="w-[20px] h-[20px] mr-[10px]">
                <Image
                  src="/images/svg/excel.svg"
                  alt=""
                  width={20}
                  height={20}
                />
              </div>
              <a
                download={item.fileName}
                href={item.filePath}
                className="text-[14px] text-[#333333] hover:text-[#4A54FF] hover:underline"
              >
                {item.fileName}
              </a>
            </div>
            <a
              download={item.fileName}
              href={item.filePath}
              className="text-[14px] text-[#4A54FF] hover:underline"
            >
              下载
            </a>
          </div>
        );
      })}
    </div>
  );
};
export default Templates;

/*
 * @Author: linqibin
 * @Date: 2025-07-28 17:30:12
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-29 08:49:18
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
"use client";
import { pw } from "@/utils";
import dayjs from "dayjs";
import { useEffect, useState } from "react";

const Clock: React.FC = () => {
    const [time, setTime] = useState<string>('00:00:00')
    useEffect(() => {
        setInterval(() => {
            setTime(dayjs().format("HH:mm:ss"))
        }, 1000);
    }, [])
  return (
    <span
      className="text-[#CBEEFC] font-semibold font-['DINAlternate']"
      style={{ fontSize: pw(24), lineHeight: pw(11), letterSpacing: pw(2) }}
    >
      {time}
    </span>
  );
};
export default Clock;

/*
 * @Author: linqibin
 * @Date: 2025-07-09 16:39:02
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 11:58:30
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getContact } from "@/api/park";
import Box from "@/components/Box";
import { pw } from "@/utils";
import { useEffect, useState } from "react";

const Contact: React.FC = () => {
  const [data, setData] = useState<ResContact[]>([]);
  useEffect(() => {
    getContact().then((res) => {
      setData(res);
    });
  }, []);
  return (
    <Box
      title="联系方式"
      style={{ width: pw(347), height: pw(211) }}
      contentStyle={{ padding: `${pw(25)} 0 0 ${pw(24)}` }}
    >
      <ul className="text-white/[.75]" style={{ fontSize: pw(14), lineHeight: pw(32) }}>
        {
          data.map((item, index) => (
            <li key={index}>
              <span>{item.name}：</span>
              <span>{item.value}</span>
            </li>
          ))
        }
      </ul>
    </Box>
  );
};
export default Contact;

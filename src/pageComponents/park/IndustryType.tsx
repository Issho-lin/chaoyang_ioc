/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:23:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 18:16:35
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
"use client";
import Box from "@/components/Box";
import { pw } from "@/utils";

const IndustryType: React.FC = () => {

  return (
    <Box
      title="产业类型"
      style={{ width: pw(348), height: pw(320) }}
    >
      <iframe src="/template/industry_type.html" frameBorder="0" width="100%" height="100%" scrolling="no"></iframe>
    </Box>
  );
};

export default IndustryType;

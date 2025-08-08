/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:23:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 10:48:38
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Box from "@/components/Box";
import { pw } from "@/utils";

const EnterpriseType: React.FC = () => {

  return (
    <Box title="企业类型分布" style={{ width: pw(382), height: pw(290) }}>
      <iframe src="/template/enterprise_type.html" frameBorder="0" width="100%" height="100%" scrolling="no"></iframe>
    </Box>
  );
};

export default EnterpriseType;

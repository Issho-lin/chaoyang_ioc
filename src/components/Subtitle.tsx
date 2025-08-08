/*
 * @Author: linqibin
 * @Date: 2025-07-31 11:15:28
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 14:26:31
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { pw } from "@/utils";

interface SubtitleProps {
  text: string;
  style?: React.CSSProperties
}

const Subtitle: React.FC<SubtitleProps> = ({ text, style }) => {
  return (
    <div className="w-[90%] flex items-center" style={{ height: pw(26), ...style }}>
      <div
        style={{ width: pw(3), marginRight: pw(2) }}
        className="h-full bg-[#088EFF]"
      ></div>
      <div
        className="flex-1 h-full text-white flex items-center"
        style={{
          background:
            "linear-gradient(-90deg, rgba(14,35,68,0), rgba(10,94,209,0.73))",
          fontSize: pw(14),
          paddingLeft: pw(12)
        }}
      >
        {text}
      </div>
    </div>
  );
};
export default Subtitle;

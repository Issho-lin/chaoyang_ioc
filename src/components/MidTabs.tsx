/*
 * @Author: linqibin
 * @Date: 2025-07-15 11:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 09:07:52
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { pw } from "@/utils";

interface MidTabsProps {
  value: string;
  onChange: (value: string) => void;
  tabs: { value: string; name: string }[];
  style?: React.CSSProperties;
  className?: string;
}

const MidTabs: React.FC<MidTabsProps> = ({
  value,
  onChange,
  tabs,
  style,
  className,
}) => {
  return (
    <div
      className={`border-[#028BFF] border-solid ${className} overflow-hidden`}
      style={{
        borderWidth: pw(1),
        borderRadius: pw(10),
        height: pw(29),
        ...style,
      }}
    >
      <div className="flex justify-center items-center w-full h-full bg-[#028bff]/[.25]">
        {tabs.map((item) => (
          <div
            key={item.value}
            className={`cursor-pointer text-[#BCC7D8] border-solid ${
              value === item.value ? "bg-[#028bff]/[.54] border-[#31AFFF]" : "border-transparent"
            }`}
            onClick={() => onChange(item.value)}
            style={{
              fontSize: pw(14),
              padding: `${pw(2)} ${pw(18)}`,
              borderRadius: pw(10),
              borderWidth: pw(2)
            }}
          >
            {item.name}
          </div>
        ))}
      </div>
    </div>
  );
};
export default MidTabs;

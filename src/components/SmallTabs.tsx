import { pw } from "@/utils";

/*
 * @Author: linqibin
 * @Date: 2025-07-15 11:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-31 14:18:47
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
interface SmallTabsProps {
  value: string;
  onChange: (value: string) => void;
  tabs: { value: string; name: string }[];
  style?: React.CSSProperties;
  className?: string;
}

const SmallTabs: React.FC<SmallTabsProps> = ({
  value,
  onChange,
  tabs,
  style,
  className,
}) => {
  return (
    <div
      className={`flex justify-center ${className}`}
      style={{ marginTop: pw(10), ...style }}
    >
      {tabs.map((item) => (
        <div
          key={item.value}
          className={`cursor-pointer ${
            value === item.value ? "text-[#1FBDFF]" : "text-[#EBFBFF]"
          }`}
          onClick={() => onChange(item.value)}
          style={{
            fontSize: pw(14),
            marginLeft: pw(6),
            marginRight: pw(6),
          }}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
};
export default SmallTabs;

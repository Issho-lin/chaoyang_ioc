import { pw } from "@/utils";

/*
 * @Author: linqibin
 * @Date: 2025-07-15 11:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-29 18:05:17
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
interface TabsProps {
  value: string;
  onChange: (value: string) => void;
  tabs: { value: string; name: string }[];
  style?: React.CSSProperties
  className?: string
}

const Tabs: React.FC<TabsProps> = ({ value, onChange, tabs, style, className }) => {
  return (
    <div className={`flex ${className}`}>
      {tabs.map((item) => (
        <div
          key={item.value}
          className={`cursor-pointer flex justify-center items-center font-[YouSheBiaoTiHei] bg-contain bg-no-repeat bg-center ${
            value === item.value
              ? "bg-[url('/images/park/tab_active.png')] text-[#01F0FF]"
              : "bg-[url('/images/park/tab.png')] text-[#2983CC]"
          }`}
          onClick={() => onChange(item.value)}
          style={{
            width: pw(110),
            height: pw(31),
            backgroundSize: `${pw(120)} ${pw(40)}`,
            marginLeft: pw(8),
            fontSize: pw(13),
            ...style
          }}
        >
          {item.name}
        </div>
      ))}
    </div>
  );
};
export default Tabs;

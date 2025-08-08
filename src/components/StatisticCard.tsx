/*
 * @Author: linqibin
 * @Date: 2025-08-01 10:29:17
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 11:27:50
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { pw } from "@/utils";

interface StatisticCardProps {
  style?: React.CSSProperties;
  value?: string | number;
  name?: string;
  unit?: string;
  children?: React.ReactNode;
  className?: string;
}

const StatisticCard: React.FC<StatisticCardProps> = ({
  style,
  value,
  name,
  unit,
  children,
  className,
}) => {
  return (
    <div
      className={`border-solid relative bg-[url('/images/energy/device.png')] bg-center bg-no-repeat ${className}`}
      style={{
        borderImage: "linear-gradient(0deg, #1D95FA, #1866D3) 10 10",
        boxShadow: `inset 0 0 ${pw(15)} rgba(60, 126, 255, 0.41)`,
        borderWidth: pw(1),
        backgroundSize: `${pw(116)} ${pw(74)}`,
        backgroundPositionY: pw(38),
        ...style,
      }}
    >
      {children || (
        <div className="flex items-center justify-start flex-col w-full h-full" style={{ marginTop: pw(16) }}>
          <div className="flex items-end">
            <div
              className="font-[YouSheBiaoTiHei] text-[#00F1FF]"
              style={{ fontSize: pw(24), lineHeight: pw(14), height: pw(14) }}
            >
              {value}
            </div>
            {!!unit && (
              <div
                style={{ fontSize: pw(14), marginLeft: pw(6), lineHeight: pw(14), height: pw(14) }}
                className="text-white"
              >
                {unit}
              </div>
            )}
          </div>
          <div
            style={{ marginTop: pw(10), fontSize: pw(13), lineHeight: pw(13), height: pw(13) }}
            className="text-white"
          >
            {name}
          </div>
        </div>
      )}
    </div>
  );
};
export default StatisticCard;

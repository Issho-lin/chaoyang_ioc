/*
 * @Author: linqibin
 * @Date: 2025-07-29 15:37:14
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 11:53:05
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { pw } from "@/utils";
import Image from "next/image";

interface BoxProps {
  children: React.ReactNode;
  titleSrc?: string;
  title?: string;
  style?: React.CSSProperties;
  contentStyle?: React.CSSProperties;
  contentClass?: string;
  extraContent?: React.ReactNode;
}

const Box: React.FC<BoxProps> = ({
  children,
  style,
  titleSrc,
  contentStyle,
  contentClass = '',
  title,
  extraContent
}) => {
  return (
    <div style={style}>
      <div
        className="w-full flex items-center justify-between"
        style={{
          height: pw(38.8),
          paddingLeft: pw(10),
          paddingRight: pw(18),
          backgroundImage:
            "linear-gradient(-91deg, rgba(6,24,49,0), rgba(33,86,179,0.65))",
          boxShadow: `0px ${pw(2)} ${pw(1)} 0px rgba(60,126,255,0.41), 0px ${pw(
            -9
          )} ${pw(31)} 0px rgba(97,146,234,0.15)`,
        }}
      >
        <div className="h-full flex items-center">
          <div
            className="flex justify-center items-center border-solid border-[#3C92FC] opacity-[0.7]"
            style={{
              width: pw(17),
              height: pw(17),
              marginRight: pw(12),
              borderWidth: pw(1),
            }}
          >
            <div
              style={{ width: pw(7), height: pw(7) }}
              className="bg-[#63DCFE]"
            ></div>
          </div>
          {!!title && (
            <div
              className="text-[#EBFBFF] font-[YouSheBiaoTiHei]"
              style={{ fontSize: pw(24), letterSpacing: pw(2) }}
            >
              {title}
            </div>
          )}
          {!!titleSrc && (
            <Image
              src={titleSrc}
              alt=""
              width={0}
              height={0}
              style={{ height: pw(18), width: "auto" }}
            />
          )}
        </div>
        {!!extraContent && (
          <div className="flex items-center">{extraContent}</div>
        )}
      </div>
      <div
        className={`w-full flex ${contentClass}`}
        style={{
          height: `calc(100% - ${pw(38.8 + 7)})`,
          marginTop: pw(7),
          backgroundColor: "rgba(13, 31, 58,0.7)",
          ...contentStyle,
        }}
      >
        {children}
      </div>
    </div>
  );
};
export default Box;

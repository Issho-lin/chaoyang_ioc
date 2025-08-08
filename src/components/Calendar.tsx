"use client";
import dayjs from "dayjs";
import { pw } from "@/utils";
import Clock from "./Clock";

const WEEKS = ["日", "一", "二", "三", "四", "五", "六"];

const Calendar: React.FC = () => {
  return (
    <div className="flex items-center h-full">
      <div
        className="text-[#CBEEFC]"
        style={{ fontSize: pw(22), lineHeight: pw(11) }}
      >
        {dayjs().format("YYYY.MM.DD")}
      </div>
      <div className="w-[1] bg-[#6CAAF6]/36" style={{ height: pw(20), marginLeft: pw(18), marginRight: pw(15) }}></div>
      <div
      className="text-[#CBEEFC]"
      style={{ fontSize: pw(22), lineHeight: pw(11), letterSpacing: pw(2) }}
      >
        星期{WEEKS[new Date().getDay()]}
      </div>
      <div className="w-[1] bg-[#6CAAF6]/36" style={{ height: pw(20), marginLeft: pw(21), marginRight: pw(20) }}></div>
      <Clock/>
    </div>
  );
};
export default Calendar;

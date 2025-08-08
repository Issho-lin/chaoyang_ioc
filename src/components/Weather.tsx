"use client";

import { getCityCode, getWeatherInfo } from "@/api/common";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

const Weather: React.FC = () => {
  const [data, setData] = useState<WeatherNow>();
  useEffect(() => {
    getCityCode("深圳").then(async (res) => {
      console.log(res);
      const cityCode = res.location?.[0]?.id;
      if (cityCode) {
        const res = await getWeatherInfo(cityCode);
        console.log(res);
        setData(res.now);
      }
    });
  }, []);
  if (!data) {
    return null;
  }
  return (
    <div className="flex items-center" style={{ marginLeft: pw(69) }}>
      <span
        className="font-[cursive] font-semibold text-white"
        style={{ fontSize: pw(28) }}
      >
        {data.temp}℃
      </span>
      <Image
        src={`/images/weather/${data.icon}.png`}
        alt={data.text}
        width={0}
        height={0}
        style={{ width: pw(57), marginLeft: pw(15) }}
      />
    </div>
  );
};
export default Weather;

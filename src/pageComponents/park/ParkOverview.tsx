/*
 * @Author: linqibin
 * @Date: 2025-07-09 08:49:53
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 18:10:34
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getParkOverview } from "@/api/park";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";
import ParkPlanning from "./ParkPlanning";
import AreaStrength from "./AreaStrength";

export const Title: React.FC<{ src: string }> = ({ src }) => {
  return (
    <h3
      className="bg-contain bg-no-repeat bg-center bg-[url('/images/park/title_line.png')] m-auto"
      style={{ width: pw(313.6), height: pw(20) }}
    >
      <Image
        src={src}
        alt=""
        width={0}
        height={0}
        className="m-auto"
        style={{ width: pw(101), height: pw(20) }}
      />
    </h3>
  );
};

const ParkOverview: React.FC = () => {
  const [data, setData] = useState<ResParkOverview>();
  useEffect(() => {
    getParkOverview().then((res) => {
      console.log(res);
      setData(res);
    });
  }, []);
  return (
    <div
      className="bg-contain bg-no-repeat bg-[url('/images/park/overview_bg.png')]"
      style={{
        width: pw(401.3),
        height: pw(915.3),
        marginTop: pw(16),
        paddingTop: pw(46),
      }}
    >
      <Title src="/images/park/title_1.png" />
      <div
        className="flex items-center justify-center"
        style={{ marginTop: pw(24) }}
      >
        {!!data ? [data.image1, data.image2].map((item) => (
          <Image
            key={item}
            src={`/api/images?name=${item}`}
            alt=""
            width={0}
            height={0}
            className="border-[#A0DFFE]"
            style={{
              width: pw(150),
              height: pw(124),
              objectFit: "cover",
              borderWidth: pw(2),
              margin: `0 ${pw(5)}`,
            }}
          />
        )) : null}
      </div>
      <p
        style={{
          width: pw(313),
          marginTop: pw(12),
          marginBottom: pw(27),
          fontSize: pw(13),
          lineHeight: pw(20)
        }}
        className="text-white m-auto"
      >
        {data?.description}
      </p>
      <ParkPlanning />
      <AreaStrength />
    </div>
  );
};
export default ParkOverview;

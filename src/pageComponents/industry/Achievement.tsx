/*
 * @Author: linqibin
 * @Date: 2025-07-10 15:55:18
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 18:12:54
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Carousel from "@/components/Carousel";
import SmallTabs from "@/components/SmallTabs";
import SwiperVideo from "@/components/SwiperVideo";
import { pw } from "@/utils";
import Image from "next/image";
import { useEffect, useState } from "react";

interface IProps {
  fetch: () => Promise<ResAchievement>;
  title: string;
}

const tabs = [
  { name: "图片", value: "picture" },
  { name: "视频", value: "video" },
];

const Achievement: React.FC<IProps> = ({ fetch, title }) => {
  const [tab, setTab] = useState("picture");
  const [pictures, setPictures] = useState<string[]>([]);
  const [videos, setVideos] = useState<string[]>([]);

  useEffect(() => {
    fetch().then((res) => {
      setPictures(res.pictures);
      setVideos(res.videos);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="" style={{ width: pw(260) }}>
      <h3
        className="font-[YouSheBiaoTiHei] text-[#EBFBFF] text-center"
        style={{
          fontSize: pw(18),
          height: pw(14),
          lineHeight: pw(14),
          marginTop: pw(18),
          marginBottom: pw(12),
        }}
      >
        {title}
      </h3>
      {tab === "picture"
        ? pictures.length > 0 && (
            <Carousel key="picture">
              {pictures.map((item) => (
                <Image
                  key={item}
                  src={`/api/images?name=${item}`}
                  alt=""
                  width={0}
                  height={0}
                  style={{ width: pw(261), height: pw(159) }}
                />
              ))}
            </Carousel>
          )
        : videos.length > 0 && (
            <Carousel key="video">
              {videos.map((item) => (
                <SwiperVideo
                  key={item}
                  src={`/api/videos?name=${item}`}
                  width={261}
                  height={159}
                />
              ))}
            </Carousel>
          )}
      <SmallTabs tabs={tabs} value={tab} onChange={setTab} />
    </div>
  );
};
export default Achievement;

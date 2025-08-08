/*
 * @Author: linqibin
 * @Date: 2025-07-10 14:39:36
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 11:55:41
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Pagination, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import React from "react";

const Carousel: React.FC<{ children: React.ReactNode, autoplay?: boolean }> = ({ children, autoplay = true }) => {
  return (
    <Swiper
      modules={[Pagination, Autoplay]}
      spaceBetween={50}
      slidesPerView={1}
      autoplay={autoplay ? { delay: 5000 } : false}
      loop={true}
      pagination={{ dynamicBullets: true }}
    >
      {React.Children.map(children, (child, index) => {
        return <SwiperSlide key={index}>{child}</SwiperSlide>;
      })}
    </Swiper>
  );
};
export default Carousel;

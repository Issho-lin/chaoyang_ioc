import { pw } from "@/utils";
import { useSwiper } from "swiper/react";

const SwiperVideo: React.FC<{ src: string, width?: number, height?: number }> = ({ src, width=400, height=400 }) => {
  const swiper = useSwiper();
  return (
    <video
      src={src}
      controls
      // width={width}
      // height={height}
      style={{ width: pw(width), height: pw(height) }}
      onPlay={() => {
        swiper.autoplay.pause();
      }}
      onPause={() => {
        swiper.autoplay.resume();
      }}
      onEnded={() => {
        swiper.autoplay.resume();
        setTimeout(() => {
            swiper.slideNext();
        }, 2000);
      }}
    />
  );
};
export default SwiperVideo;

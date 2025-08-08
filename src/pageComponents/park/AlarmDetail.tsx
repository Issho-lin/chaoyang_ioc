/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:29:09
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-01 18:04:12
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getAlarmDetails } from "@/api/park";
import Box from "@/components/Box";
import PieChart from "@/components/PieChart";
import { cfz, pw } from "@/utils";
import { useCallback, useEffect, useState } from "react";

const AlarmDetail: React.FC = () => {
  const [data, setData] = useState<ResAlarmDetail>({
    statistics: [],
    alarmType: [],
  });

  useEffect(() => {
    getAlarmDetails().then((res) => {
      setData(res);
    });
  }, []);


  const options = useCallback(() => {
    return {
      tooltip: {
        trigger: "item",
        textStyle: {
          fontSize: cfz(14),
        },
      },
      legend: {
        orient: "vertical",
        right: '15%',
        y: "center",
        itemWidth: cfz(6),
        itemHeight: cfz(6),
        itemGap: cfz(25),
        icon: 'circle',
        textStyle: {
          color: '#B5D4F4',
          fontSize: cfz(12)
        }
      },
      color: ['#1F68E2', '#44DA83', '#FFE222', '#F36823'],
      graphic: [{
        type: 'image',          // 指定为图片类型
        left: '8%',         // 水平居中 
        top: 'middle',          // 垂直居中
        style: {
          image: '/images/park/pie_bg_2.png',  // 图片URL或base64
          width: cfz(178),           // 图片宽度
          height: cfz(178)           // 图片高度 
        },
        z: -1                   // 层级置于底层 
      }],
      series: [
        {
          name: "告警类型",
          type: "pie",
          clockwise: false,
          radius: ['50%', '60%'],
          center: ["34%", "50%"],
          label: {
            show: false,
          },
          labelLine: {
            show: false,
          },
          data: data.alarmType,
        },
      ],
    };
  }, [data]);
  return (
    <Box
      title="告警详情"
      style={{ width: pw(347), height: pw(320) }}
      contentClass="flex-col justify-center items-center"
    >
      <ul
        className="bg-contain bg-no-repeat bg-center bg-[url('/images/park/statis_bg_2.png')] flex justify-center items-start"
        style={{
          width: pw(325),
          height: pw(108),
          paddingLeft: pw(60),
          paddingRight: pw(12),
          paddingTop: pw(13)
        }}
      >
        {data.statistics.map((item, index) => (
          <li
          key={index}
          className="flex flex-col justify-center items-center flex-1 relative"
        >
          <p
            className={`font-bold ${
              index === 0
                ? "text-[#FFE222] font-[YouSheBiaoTiHei]"
                : "text-white"
            }`}
            style={{ fontSize: index === 0 ? pw(20) : pw(18), height: pw(24) }}
          >
            {item.value}
          </p>
          <p className={`${index === 0 ? 'text-[#ECF9FF]' : 'text-[#8FABB7]'}`} style={{ fontSize: pw(12) }}>
            {item.name}
          </p>
            {index < 2 && (
              <div className="bg-[#91D0D6] opacity-[0.3] absolute right-0 top-[50%] -translate-y-2/4" style={{ width: pw(1), height: pw(26) }}></div>
            )}
        </li>
        ))}
      </ul>
      <PieChart options={options} style={{ width: "100%", height: `calc(100% - ${pw(78)})`, marginTop: `-${pw(20)}` }} />
    </Box>
  );
};
export default AlarmDetail;

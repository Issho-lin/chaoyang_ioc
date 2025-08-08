/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:23:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-06 15:11:58
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getHouseStatus } from "@/api/park"
import Box from "@/components/Box"
import PieChart from "@/components/PieChart"
import { cfz, pw } from "@/utils"
import { useCallback, useEffect, useState } from "react"

const HouseStatus: React.FC = () => {
    const [data, setData] = useState<ResHouseStatus[]>([])
    useEffect(() => {
        getHouseStatus().then(res => {
            setData(res)
        })
    }, [])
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
                right: "20%",
                y: "center",
                itemWidth: 6,
                itemHeight: 6,
                itemGap: 20,
                icon: "circle",
                textStyle: {
                  color: "#B5D4F4",
                  fontSize: 12,
                },
              },
              color: ["#1F68E2", "#44DA83", "#FFE222", "#F99219", "#747DF8"],
              graphic: [
                {
                  type: "image", // 指定为图片类型
                  left: "8.5%", // 水平居中
                  top: "middle", // 垂直居中
                  style: {
                    image: "/images/park/pie_bg_2.png", // 图片URL或base64
                    width: cfz(210), // 图片宽度
                    height: cfz(210), // 图片高度
                  },
                  z: -1, // 层级置于底层
                },
              ],
            series: [
                {
                    name: "房源状态",
                    type: "pie",
                    radius: ["50%", "62%"],
                    center: ["32%", "50%"],
                    label: {
                        show: false
                    },
                    labelLine: {
                        show: false,
                    },
                    data,
                }
            ]
        }
    }, [data])
    return (
        <Box title="房源状态分布" style={{ width: pw(440), height: pw(300) }}>
            <PieChart options={options} style={{ width: '100%', height: '100%' }}/>
        </Box>
    )
}

export default HouseStatus
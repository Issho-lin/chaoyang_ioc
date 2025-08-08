/*
 * @Author: linqibin
 * @Date: 2025-07-09 10:23:10
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-04 15:28:24
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { getEnterpriseType } from "@/api/park"
import PieChart from "@/components/PieChart"
import { cfz } from "@/utils"
import { useCallback, useEffect, useState } from "react"

const EnterpriseType: React.FC = () => {
    const [data, setData] = useState<ResBuildingType[]>([])
    useEffect(() => {
        getEnterpriseType().then(res => {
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
                right: "15%",
                y: "center",
                itemWidth: cfz(6),
                itemHeight: cfz(6),
                itemGap: cfz(20),
                icon: "circle",
                textStyle: {
                  color: "#B5D4F4",
                  fontSize: cfz(12),
                },
              },
              color: ["#1F68E2", "#747DF8", "#44DA83", "#F9E419", "#F99219"],
              graphic: [
                {
                  type: "image", // 指定为图片类型
                  left: "9%", // 水平居中
                  top: "middle", // 垂直居中
                  style: {
                    image: "/images/park/pie_bg_1.png", // 图片URL或base64
                    width: cfz(216), // 图片宽度
                    height: cfz(216), // 图片高度
                  },
                  z: -1, // 层级置于底层
                },
              ],
            series: [
                {
                    name: "企业类型",
                    type: "pie",
                    radius: ["70%", "84%"],
                    center: ["35%", "50%"],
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
        <PieChart options={options} style={{ width: "100%", height: "100%" }} />
    )
}

export default EnterpriseType
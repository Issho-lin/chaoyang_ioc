"use client";
import { getRevenueRatio } from "@/api/industry"
import PieChart from "@/components/PieChart"
import { cfz } from "@/utils"
import { useCallback, useEffect, useState } from "react"

const RevenueRatio: React.FC = () => {
    const [data, setData] = useState<ResRevenueRatio[]>([])

    useEffect(() => {
        getRevenueRatio().then(res => {
            setData(res)
        })
    }, [])

    const options = useCallback(() => {
        return {
            title: {
                text: '2024年营收占比',
                textStyle: {
                    color: '#FFFFFF',
                    fontSize: cfz(14)
                },
                y: '8%',
                x: 'center'
            },
            tooltip: {
                trigger: "item",
                textStyle: {
                    fontSize: cfz(14)
                },
            },
            legend: {
                orient: "vertical",
                right: "15%",
                y: "35%",
                itemWidth: cfz(6),
                itemHeight: cfz(6),
                itemGap: cfz(15),
                icon: "circle",
                textStyle: {
                  color: "#B5D4F4",
                  fontSize: cfz(12),
                },
              },
            color: ["#1F68E2", "#44DA83", "#FFE222", "#F36823"],
            graphic: [
                {
                  type: "image", // 指定为图片类型
                  left: "8%", // 水平居中
                  top: "21%", // 垂直居中
                  style: {
                    image: "/images/park/pie_bg_2.png", // 图片URL或base64
                    width: cfz(160), // 图片宽度
                    height: cfz(160), // 图片高度
                  },
                  z: -1, // 层级置于底层
                },
              ],
            series: [
                {
                    name: "营收",
                    type: "pie",
                    radius: ["45%", "58%"],
                    center: ["33%", "60%"],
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
        <PieChart options={options} style={{ width: '100%', height: '100%' }}/>
    )
}
export default RevenueRatio
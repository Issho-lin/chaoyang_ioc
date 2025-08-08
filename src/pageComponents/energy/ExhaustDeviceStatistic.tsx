import { getExhaustDeviceStatistic } from "@/api/energy";
import { useEffect, useState } from "react";
import WeekOperation from "./WeekOperation";
import RealTimeOnline from "./RealTimeOnline";
import Box from "@/components/Box";
import { pw } from "@/utils";
import StatisticCard from "@/components/StatisticCard";

const ExhaustDeviceStatistic: React.FC = () => {
  const [data, setData] = useState<ResExhaustDeviceStatistic>({
    statistic: [],
    weeks: [],
    days: [],
  });
  useEffect(() => {
    getExhaustDeviceStatistic().then((res) => {
      setData(res);
    });
  }, []);

  return (
    <Box title="排污设施统计" style={{ width: pw(1056), height: pw(317) }} contentStyle={{ padding: `${pw(14)} 0 ${pw(14)} ${pw(18)}` }}>
      <div
        style={{ width: pw(350) }}
        className="flex flex-wrap justify-between"
      >
        {data.statistic.map((item, index) => (
          <StatisticCard
            key={index}
            style={{ width: pw(170), height: pw(110) }}
            {...item}
          />
        ))}
      </div>
      <div className="h-full flex justify-between" style={{ width: `calc(100% - ${pw(368)})`, marginLeft: pw(18) }}>
        <WeekOperation data={data.weeks} />
        <RealTimeOnline data={data.days} />
      </div>
      
    </Box>
  );
};
export default ExhaustDeviceStatistic;

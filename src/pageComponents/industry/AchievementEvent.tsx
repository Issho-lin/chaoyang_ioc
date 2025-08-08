import Box from "@/components/Box";
import { pw } from "@/utils";
import ParkAchievement from "./ParkAchievement";
import EnterpriseAchievement from "./EnterpriseAchievement";
import AnnualEvent from "./AnnualEvent";
import OperationAchievement from "./OperationAchievement";

const AchievementEvent: React.FC = () => {
  return (
    <Box
      title="成果及事件"
      style={{ width: pw(1128), height: pw(288) }}
      contentClass="justify-between"
      contentStyle={{ paddingLeft: pw(16), paddingRight: pw(16) }}
    >
      <ParkAchievement />
      <EnterpriseAchievement />
      <OperationAchievement />
      <AnnualEvent />
    </Box>
  );
};
export default AchievementEvent;

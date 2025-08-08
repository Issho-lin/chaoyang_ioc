import { getParkAchievement } from "@/api/industry";
import Achievement from "./Achievement";

const ParkAchievement: React.FC = () => {
  return (
    <Achievement fetch={getParkAchievement} title="园区成果"/>
  );
};
export default ParkAchievement;

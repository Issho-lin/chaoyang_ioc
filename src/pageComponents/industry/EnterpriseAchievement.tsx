import { getEnterpriseAchievement } from "@/api/industry";
import Achievement from "./Achievement";

const EnterpriseAchievement: React.FC = () => {

  return (
    <Achievement fetch={getEnterpriseAchievement} title="企业成果" />
  );
};
export default EnterpriseAchievement;

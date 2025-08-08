import { getOperationAchievement } from "@/api/industry"
import Achievement from "./Achievement"

const OperationAchievement: React.FC = () => {
    return (
        <Achievement fetch={getOperationAchievement} title="运营成果"/>
    )
}
export default OperationAchievement
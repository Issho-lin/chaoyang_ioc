import { getAnnualEvent } from "@/api/industry";
import Achievement from "./Achievement";

const AnnualEvent: React.FC = () => {
    return (
        <Achievement fetch={getAnnualEvent} title="年度事件"/>
    )
}
export default AnnualEvent;
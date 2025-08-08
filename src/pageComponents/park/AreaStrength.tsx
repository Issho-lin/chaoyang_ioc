import { getAreaStrength } from "@/api/park";
import { useEffect, useState } from "react";
import { Title } from "./ParkOverview";
import { pw } from "@/utils";

const AreaStrength = () => {
  const [data, setData] = useState("");
  useEffect(() => {
    getAreaStrength().then((res) => {
      setData(res.description);
    });
  }, []);
  return (
    <div>
      <Title src="/images/park/title_3.png" />
      <p
        className="text-white m-auto"
        style={{
          width: pw(313),
          marginTop: pw(20),
          marginBottom: pw(27),
          fontSize: pw(13),
          lineHeight: pw(20),
        }}
      >
        {data}
      </p>
    </div>
  );
};
export default AreaStrength;

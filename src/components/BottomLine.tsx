import { pw } from "@/utils";

const BottomLine: React.FC = () => {
  return (
    <div
      className="bg-contain bg-no-repeat bg-[url('/images/home/bottom.png')] absolute left-2/4 -translate-x-2/4"
      style={{ width: pw(1888), height: pw(20), bottom: pw(11) }}
    ></div>
  );
};
export default BottomLine;

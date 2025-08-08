import { pw } from "@/utils";

interface LabelCardProps {
  style?: React.CSSProperties;
  value?: string | number;
  name?: string;
  unit?: string;
  children?: React.ReactNode;
  className?: string
}

const LabelCard: React.FC<LabelCardProps> = ({
  style,
  value,
  name,
  unit,
  children,
  className
}) => {
  return (
    <div
      className={`border-solid relative ${className}`}
      style={{
        borderImage:
          "linear-gradient(0deg, rgba(29, 149, 250, 0.6), rgba(24, 102, 211, 0.6)) 10 10",
        boxShadow: `inset 0 0 ${pw(15)} rgba(60, 126, 255, 0.41)`,
        borderWidth: pw(1),
        ...style,
      }}
    >
      <div
        className="border-solid border-[#23A9E6] absolute"
        style={{
          width: pw(10),
          height: pw(10),
          borderLeftWidth: pw(1),
          borderTopWidth: pw(1),
          left: pw(-1),
          top: pw(-1),
        }}
      ></div>
      <div
        className="border-solid border-[#23A9E6] absolute"
        style={{
          width: pw(10),
          height: pw(10),
          borderRightWidth: pw(1),
          borderBottomWidth: pw(1),
          right: pw(-1),
          bottom: pw(-1),
        }}
      ></div>
      {children || (
        <div className="flex items-center justify-center flex-col w-full h-full">
          <div
            className="font-[YouSheBiaoTiHei] text-[#00F1FF]"
            style={{ fontSize: pw(19) }}
          >
            {value}
            {!!unit && (
              <span
                style={{ fontSize: pw(14), marginLeft: pw(6) }}
                className="text-white"
              >
                {unit}
              </span>
            )}
          </div>
          <div
            style={{ marginTop: pw(0), fontSize: pw(14) }}
            className="text-white"
          >
            {name}
          </div>
        </div>
      )}
    </div>
  );
};
export default LabelCard;

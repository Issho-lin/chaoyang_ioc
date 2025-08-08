declare interface ResParkOverview {
  description: string;
  image1: string;
  image2: string;
}

declare interface ResParkPlanning {
  name: string;
  value: number | string;
  unit: string;
}

declare interface ResIndustryOrientation {
  statistics: {
    name: string;
    value: number;
    unit: string;
  }[];
  employmentCount: { x: string; y: number }[];
  gdp: { x: string; y: number }[];
  employmentDensity: { x: string; y: number }[];
  gdpRatio: { x: string; y: number }[];
  marketOccupancy: { x: string; y: number }[];
}

declare interface ResParkRevenue {
  name: string;
  value: number;
  unit: string;
}

declare interface ResBuildingType {
  name: string;
  value: number;
}

declare interface ResEnterpriseType {
  name: string;
  value: number;
}

declare interface ResHouseType {
  name: string;
  value: number;
}

declare interface ResHouseStatus {
  name: string;
  value: number;
}

declare interface ResAreaStrength {
  description: string;
}

declare interface ResIndustryType {
  name: string;
  value: number;
}

declare interface ResIndustryTendency {
  x: string;
  y: number;
}

declare interface ResDeviceStatistic {
  statistics: { name: string; value: number | string }[];
  chart: { name: string; value: number | string }[];
}

declare interface ResAlarmDetail {
  statistics: { name: string; value: number | string }[];
  alarmType: {
    name: string;
    value: number;
  }[];
}

declare interface ResParkInformation {
  id: number;
  content: string;
  linkUrl: string;
}

declare interface ResParkPolicy {
  id: number;
  content: string;
  linkUrl: string;
}

declare interface ResContact {
  name: string
  value: string
}

declare interface ResSettledProcess {
  order: number;
  content: string;
}

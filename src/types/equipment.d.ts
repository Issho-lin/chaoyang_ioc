declare interface ResDeviceOverview {
    name: string;
    value: number | string;
}

declare interface ResDeviceTrend {
    "x": string;
    "y": number;
}

declare interface ResDeviceType {
    name: string;
    value: number;
}

declare interface ResRealtimeOnline {
    x: string
    y: number
}

declare interface ResAlarmType {
    day: { name: string, value: number }[];
    month: { name: string, value: number }[];
    year: { name: string, value: number }[];
}

declare interface ResAlarmTrend {
    x: string;
    y: number;
}

declare interface ResAlarmCount {
    day: { name: string, value: number }[];
    month: { name: string, value: number }[];
    year: { name: string, value: number }[];
}

declare interface ResEquipAlarmDetail {
    statistic: {
        name: string;
        value: number;
    }[];
    list: {
        alarmTime: string;
        alarmLevel: string;
        alarmContent: string;
        alarmStatus: string;
    }[];
}

declare interface ResFocusDeviceStatus {
    deviceName: string;
    status: string;
    alarmCount: number;
    icon: string;
}

declare interface ResWorkOrderOverview {
    statistic: {
        name: string;
        value: number;
    }[];
    list: {
        time: string;
        content: string;
        status: string;
    }[];
}

declare interface ResWorkOrderStatistic {
    day: { x: string, total: number, finished: number }[];
    month: { x: string, total: number, finished: number }[];
    year: { x: string, total: number, finished: number }[];
}
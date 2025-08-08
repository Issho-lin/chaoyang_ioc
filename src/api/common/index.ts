/*
 * @Author: linqibin
 * @Date: 2025-07-28 14:22:21
 * @LastEditors: linqibin
 * @LastEditTime: 2025-07-29 10:08:06
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */

export async function getCityCode(cityName: string): Promise<City> {
  try {
    const response = await fetch(`/api/city_code?city=${cityName}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

export async function getWeatherInfo(cityCode: string): Promise<{now: WeatherNow}>  {
  try {
    const response = await fetch(`/api/weather_info?cityCode=${cityCode}`);
    console.log(response);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (error) {
    throw new Error(`获取区域数据失败: ${error}`);
  }
}

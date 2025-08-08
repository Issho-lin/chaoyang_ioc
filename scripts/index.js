/*
 * @Author: linqibin
 * @Date: 2025-08-05 17:16:47
 * @LastEditors: linqibin
 * @LastEditTime: 2025-08-05 18:48:36
 * @Description: 
 * 
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import key_list from './key_list.js'
import key_value from './key_value.js'
import multi_chart from './multi_chart.js'
import object from './object.js'
import title_data_list from './title_data_list.js'
import title_data from './title_data.js'
import fileMap from './manifest.js'

const scriptMap = {
  key_list,
  key_value,
  multi_chart,
  object,
  title_data_list,
  title_data
}

const fileKeys = Object.keys(fileMap)

fileKeys.forEach(fileName => {
  const scriptKey = fileMap[fileName]['script']
  scriptMap[scriptKey](fileName)
})
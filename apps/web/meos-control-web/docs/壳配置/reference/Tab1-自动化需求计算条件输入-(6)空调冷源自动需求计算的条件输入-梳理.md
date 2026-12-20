# 空调冷源自动需求计算的条件输入 - 页面code映射关系梳理

> **数据来源**：华润万象天地（qa环境）完整返回数据，比 mock.json 覆盖更全

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 自动化需求计算条件输入 > **空调冷源自动需求计算的条件输入**」Tab页的前端展示字段与后端数据code的映射关系。

该Tab页对应 `src/views/xshellConfiguration/configRight/algorithmLogic.vue` 中的 `firstTabOn === '6'`（ACAC，空调冷源），由 `ACAC_SECTION_CONFIG` 定义 **10 个分组区域**。数据经 `getShellConfigQuery('alg')` 查询 `/shellConfig/query` 后，通过 `fillAcacSectionData` 分发到对应的 `xshellFormList`。

华润万象天地数据中该Tab共有 **10 个 group、249 条 item、89 个唯一 code**，所有分组均有数据。

---

## 2. 分组总览

| # | group | 页面区域 | 前端dataKey | 实例维度 | item数 | 唯一code数 |
|---|-------|---------|-------------|---------|--------|-----------|
| 1 | `group_alg_cooling_condition` | 供冷工况 | `supplyCoolData` | 冷站系统（2个） | 46 | 25 |
| 2 | `group_alg_cool_store_condition` | 蓄冷工况 | `storageCoolData` | 冷站系统（2个） | 10 | 5 |
| 3 | `group_alg_cool_release_condition` | 放冷工况 | `releaseCoolData` | 冷站系统（2个） | 14 | 7 |
| 4 | `group_alg_cool_free_condition` | 免费冷工况 | `freeCoolData` | 冷站系统（2个） | 6 | 3 |
| 5 | `group_alg_common_condition` | 通用工况 | `commonConditionData` | 冷站系统（2个） | 22 | 11 |
| 6 | `group_alg_acac_cold_out_temp` | 冷机出水温度设定逻辑条件输入（针对单个冷站） | `coldOutData` | 冷站系统（2个） | 20 | 10 |
| 7 | `group_alg_acac_temp_press_diff` | 供回水温差/压差逻辑条件输入 | `tempPressData` | 冷站系统（2个） | 18 | 9 |
| 8 | `group_alg_acac_diff` | 泵组供回水温差/压差逻辑条件输入 | `pumpTempPressData` | 泵组（7个） | 98 | 14 |
| 9 | `group_alg_acac_freq` | 控制组频率约束 | `controlGroupFreqData` | 控制组/设备（14台） | 14 | 4 |
| 10 | `group_alg_out_wet_ball_temp` | 室外湿球温度配置 | `outWetBallTempData` | 项目级 | 1 | 1 |

**冷站系统实例：**
- `Sy44030500028033be2d378c4568a63318d046e42637` → 中央空调供冷全系统
- `Sy99099988821922839430463172609` → 中央空调供冷全系统-XN02

---

## 3. 供冷工况（group_alg_cooling_condition）

> 针对单个冷站，objectId区分系统实例。子Tab：加机逻辑 / 间歇供冷加机 / 减机前置条件

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 子Tab | 中央空调供冷全系统当前值 | XN02当前值 |
|-----|---------|---------|-----|------|-------|------|---------|-------|--------------------------|-----------|
| 1 | 供冷满足状态计算截止时间 | `alg_air_cooling_calculate_deadline` | min | 0-1440 | 30 | 0 | true | 加机逻辑 | 30 | 30 |
| 2 | 串联冷机组负载率最大值 | `alg_air_cooling_chiller_rate_max` | % | 0-100 | 90 | 1 | true | 加机逻辑 | 90 | 未返回 |
| 3 | 冷机负载率最大值 | `alg_air_cooling_ele_iplr_max` | % | 0-100 | 90 | 1 | true | 加机逻辑 | 90 | 未返回 |
| 4 | 双工况冷机负载率最大值 | `alg_air_cooling_dua_iplr_max` | % | 0-100 | 90 | 1 | true | 加机逻辑 | 90 | 未返回 |
| 5 | 吸收式冷机负载率最大值 | `alg_air_cooling_abs_iplr_max` | % | 0-100 | 90 | 1 | true | 加机逻辑 | 90 | 未返回 |
| 6 | 判断加机的负载率加权平均差值P | `alg_air_cooling_add_average_P` | % | -100-100 | -3 | 1 | true | 加机逻辑 | -3 | -3 |
| 7 | 判断加机的出水温度加权平均差值M | `alg_air_cooling_add_otw_M` | / | -10-10 | 1 | 1 | true | 加机逻辑 | 1 | 1 |
| 8 | 判断加开大机还是小机的加权平均差值M的范围 | `alg_air_cooling_add_average_M` | / | -10-10 | 2,1 | 1 | true | 加机逻辑 | -2,-10 | 2,1 |
| 9 | 满足加机前置条件持续时长 | `alg_air_cooling_add_pre_duration` | min | 0-1440 | 30 | 0 | true | 加机逻辑 | 30 | 30 |
| 10 | 加机后保持时间 | `alg_air_cooling_add_post_duration` | min | 0-1440 | 30 | 0 | true | 加机逻辑 | 30 | 30 |
| 11 | 判断空间数量占比过低的持续时长 | `alg_air_cooling_space_low_duration` | min | 0-1440 | 60 | 0 | true | 加机逻辑 | 60 | 90 |
| 12 | 间歇供冷-冷机全部停止后保持时间 | `alg_air_cooling_stop_hold_duration` | min | 0-1440 | 30 | 0 | true | 间歇供冷加机 | 30 | 30 |
| 13 | 判断加机的负载率加权平均差值P间歇供冷-供水温度上限值与持续时间 | `alg_air_cooling_add_tmax_duration` | ℃,min | 0-99;0-1440 | 15,30 | 1 | true | 间歇供冷加机 | 15,30 | 15,30 |
| 14 | 触发减机判断的冷机负载率下限值 | `alg_air_cooling_sub_iplr_min` | % | 0-100 | 20 | 1 | true | 减机前置条件 | 21 | 20 |
| 15 | 触发高效组合计算的冷机综合负载率下限值 | `alg_air_cooling_efc_iplr_min` | % | 0-100 | 80 | 1 | true | 减机前置条件 | 80 | 80 |
| 16 | 冷机组最优负荷率阈值 | `alg_air_cooling_best_iplr_threshold` | % | 0-200 | 85 | 1 | true | 减机前置条件 | 85 | 85 |
| 17 | 只开一台冷机减机负载率阈值判断 | `alg_air_cooling_one_iplr_threshold` | % | 0-100 | 45 | 1 | true | 减机前置条件 | 45 | 45 |
| 18 | 满足减机判断条件的持续时长 | `alg_air_cooling_sub_timing` | min | 0-1440 | 30 | 0 | true | 减机前置条件 | 30 | 30 |
| 19 | 减机后保持时间 | `alg_air_cooling_sub_chill_duration` | min | 0-1440 | 30 | 0 | true | 减机前置条件 | 30 | 30 |
| 20 | 距离关机结束时间不做减机配置 | `alg_air_cooling_no_sub_chill_time` | min | 0-1440 | 45 | 0 | true | 减机前置条件 | 45 | 45 |
| 21 | 多冷机按综合负载率减机阈值 | `alg_air_cooling_mul_iplr_threshold` | % | 0-100 | 65 | 0 | true | 减机前置条件 | 76 | 65 |
| 22 | 多冷机按综合负载率减机持续时长 | `alg_air_cooling_mul_iplr_duration` | min | 0-1440 | 30 | 0 | true | 减机前置条件 | 35 | 30 |
| 23 | 无负载率主机减机加权平均差值 M | `alg_air_cooling_no_load_m` | / | -10-10 | -1 | 0 | true | 减机前置条件 | -5 | -1 |
| 24 | 免费冷额定冷量与开启冷机额定冷量偏差 | `alg_air_cooling_free_cool_diff` | % | 0-100 | 50 | 0 | true | 减机前置条件 | 55 | 50 |
| 25 | 加权平均温度差值M | `alg_air_cooling_weight_avg_temp_diff_m` | ℃ | -10-10 | 1 | 0 | true | 减机前置条件 | 2.6 | 1 |

---

## 4. 蓄冷工况（group_alg_cool_store_condition）

> 针对单个冷站，objectId区分系统实例。子Tab：蓄冷开启阶段 / 蓄冷运行阶段

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 子Tab | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-------|------|
| 1 | 不启动蓄冷的蓄冷率上限 | `alg_air_cooling_no_stra_max` | % | 0-100 | 85 | 1 | true | 蓄冷开启阶段 | |
| 2 | 基于蓄冷率判定冷机开启台数 | `alg_air_cooling_machine_open_stra` | % | 0-100 | 50 | 1 | true | 蓄冷开启阶段 | |
| 3 | 蓄冷停止的蓄冷率下限 | `alg_air_cooling_stop_stra_min` | % | 0-100 | 98 | 1 | true | 蓄冷运行阶段 | |
| 4 | 蓄冷减机的回液温度上限 | `alg_air_cooling_sub_relt_max` | ℃ | -100-100 | -2.5 | 1 | true | 蓄冷运行阶段 | |
| 5 | 蓄冷台数变化保持时间 | `alg_air_cooling_num_change_duration` | min | 0-1440 | 30 | 0 | true | 蓄冷运行阶段 | 5的倍数 |

两个系统实例的当前值与默认值一致。

---

## 5. 放冷工况（group_alg_cool_release_condition）

> 针对单个冷站，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 完全放冷蓄冷率上限 | `alg_air_cooling_rele_stra_max` | % | 0-100 | 5 | 1 | true | |
| 2 | 放冷开状态持续时间 | `alg_air_cooling_rele_open_duration` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 3 | 判断加机的供水温度差值与持续时间 | `alg_air_cooling_add_wtdi_duration` | ℃,min | 0-99;0-1440 | 1,5 | 1 | true | 成对值，格式"温度,时长" |
| 4 | 放冷不满足状态蓄冷率上限 | `alg_air_cooling_dis_stra_max` | % | 0-100 | 10 | 1 | true | |
| 5 | 放冷冷机台数变化保持时间 | `alg_air_cooling_rele_change_duration` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 6 | 平均蓄冷率低于下限值持续时长 | `alg_air_cooling_low_duration` | min | 0-1440 | 10 | 0 | true | 5的倍数 |
| 7 | 需求冷量预测稳定状态持续时间 | `alg_air_cooling_sta_duration` | min | 0-1440 | 30 | 0 | true | 5的倍数 |

两个系统实例的当前值与默认值一致。

---

## 6. 免费冷工况（group_alg_cool_free_condition）

> 针对单个冷站，objectId区分系统实例。子Tab：免费冷开启 / 免费冷关闭

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 子Tab | 系统1当前值 | XN02当前值 |
|-----|---------|---------|-----|------|-------|------|---------|-------|------------|-----------|
| 1 | 免费冷开启室外湿球温度阈值 | `alg_air_cooling_free_start_temp_threshold` | ℃ | 0-99 | 14 | 1 | true | 免费冷开启 | 14 | 14 |
| 2 | 免费冷开状态持续时长 | `alg_air_cooling_free_open_duration` | min | 0-1440 | 15 | 0 | true | 免费冷开启 | 20 | 15 |
| 3 | 免费冷关闭供水温度阈值及持续时间 | `alg_air_cooling_free_close_temp_threshold` | ℃,min | 0-99;0-1440 | 20,30 | 1 | true | 免费冷关闭 | 20,30 | 20,30 |

---

## 7. 通用工况（group_alg_common_condition）

> 针对单个冷站，objectId区分系统实例。子Tab：安全运行 / 高效运行

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 子Tab | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-------|------|
| 1 | 冷机开启限制规则 | `alg_air_cooling_open_rule` | / | / | [] | 0 | true | 安全运行 | 复杂结构，多行动态表单；两系统当前均为空 |
| 2 | 流量需求配置 | `alg_air_cooling_flow_demand_conf` | / | / | [] | 0 | true | 安全运行 | 复杂结构；系统1有2条配置，系统2为空 |
| 3 | 是否支持同时开启大小机 | `alg_air_cooling_machine_mix_enabled` | / | 是/否 | 空 | 0 | true | 安全运行 | 单选/枚举，无默认值 |
| 4 | 冷却水回水上限值 | `alg_air_cooling_water_return_max` | ℃ | 0-99 | 40 | 1 | true | 安全运行 | 弹窗配置，按设备设置；系统1配置14台设备，系统2为空 |
| 5 | 冷却水回水上限值持续时间 | `alg_air_cooling_water_return_duration` | min | 1-1440 | 30 | 0 | true | 安全运行 | 5的倍数 |
| 6 | 冷机间隔开启限制规则 | `alg_air_cooling_start_interval_rule` | / | / | [] | 0 | true | 安全运行 | 复杂结构，多行动态表单；系统1有2条规则，系统2为空 |
| 7 | 屏蔽所有控制指令 | `alg_air_cooling_shield_all_enabled` | / | true/false | false | 0 | true | 安全运行 | 两系统当前值均为true |
| 8 | 屏蔽台数整定逻辑 | `alg_air_cooling_shield_count_enabled` | / | true/false | false | 0 | true | 安全运行 | 系统1当前true，系统2当前false |
| 9 | 热泵散热平衡计算间隔时间 | `alg_air_cooling_pump_dish_inter` | h | 0-17520 | 8760 | 0 | true | 高效运行 | |
| 10 | 供冷失衡 | `alg_air_cooling_splc_imba` | / | 1-3 | 1.2 | 1 | true | 高效运行 | 前缀：散热Qc＞供冷Qd |
| 11 | 供热失衡 | `alg_air_cooling_splh_imba` | / | 0-1 | 0.8 | 1 | true | 高效运行 | 前缀：散热Qc＜供冷Qd |

---

## 8. 冷机出水温度设定逻辑条件输入（group_alg_acac_cold_out_temp）

> 针对单个冷站，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 系统1当前值 | XN02当前值 |
|-----|---------|---------|-----|------|-------|------|---------|------------|-----------|
| 1 | 出水温度默认设定值 | `alg_air_cooling_temp_default` | ℃ | 1-99 | 10 | 1 | true | 10 | 10 |
| 2 | 出水温度设定值上下限 | `alg_air_cooling_temp_max_min` | ℃ | 0-99 | 7,13 | 1 | false | 7,13 | 7,13 |
| 3 | 出水温度设定修改后保持时间 | `alg_air_cooling_temp_set_duration` | min | 0-1440 | 30 | 0 | true | 30 | 30 |
| 4 | 供水温度超出标准可容忍时长 | `alg_air_cooling_temp_overrun_time` | min | 0-1440 | 空 | 0 | false | 60 | 空 |
| 5 | 回水温度设定值上下限 | `alg_air_cooling_temp_return_threshold` | ℃ | -99-99 | -99,99 | 1 | false | -99,99 | -99,99 |
| 6 | 特殊空间SS下的出水温度默认设定值 | `alg_air_cooling_temp_ss_default` | ℃ | 1-99 | 8 | 1 | true | 8 | 8 |
| 7 | 特殊空间SS下的出水温度差值ΔT | `alg_air_cooling_temp_ss_diff` | ℃ | 1-99 | 2 | 1 | true | 2 | 2 |
| 8 | 特殊空间SS下的出水温度设定修改后保持时间 | `alg_air_cooling_temp_ss_duration` | min | 0-1440 | 30 | 0 | true | 30 | 30 |
| 9 | 冷冻水出水温度调节幅度 | `alg_air_cooling_temp_adjust_range` | ℃ | 0-99 | 1 | 1 | true | 1.2 | 1 |
| 10 | 串联冷机主对象出水温度调整幅度 | `alg_air_cooling_temp_main_adjust` | ℃ | 0-99 | 0.5 | 1 | true | 0.8 | 0.5 |

---

## 9. 供回水温差/压差逻辑条件输入（group_alg_acac_temp_press_diff）

> 针对单个冷站，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 系统1当前值 | XN02当前值 |
|-----|---------|---------|-----|------|-------|------|---------|------------|-----------|
| 1 | 冷冻水泵控制模式 | `alg_air_cooling_pump_control_mode` | / | / | 空 | 0 | true | chillWaterDetaPressSet | 空 |
| 2 | 供回水温差默认设定值 | `alg_air_cooling_temp_diff_default` | ℃ | 0-99 | 5 | 1 | true | 5 | 5 |
| 3 | 供回水温差设定值的上下限 | `alg_air_cooling_temp_diff_threshold` | ℃ | 0-99 | 2,8 | 1 | false | 2,40 | 2,8 |
| 4 | 供回水温差设定修改后保持时间 | `alg_air_cooling_temp_diff_duration` | min | 0-1440 | 15 | 0 | true | 15 | 15 |
| 5 | 供回水压差默认设定值 | `alg_air_cooling_pres_diff_default` | kPa | 0-999 | 60 | 1 | true | 60 | 60 |
| 6 | 压差调整幅度的配置 | `alg_air_cooling_pres_diff_range` | kPa | 0-999 | 10 | 1 | true | 10 | 10 |
| 7 | 冷冻水供回水压差设定值的上下限 | `alg_air_cooling_pres_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 3,33 | 40,100 |
| 8 | 供回水压差设定修改后保持时间 | `alg_air_cooling_pres_diff_duration` | min | 0-1440 | 15 | 0 | true | 15 | 15 |
| 9 | 供回水温差调整幅度配置 | `alg_air_cooling_supply_return_water_temp_diff_conf` | ℃ | 0-99 | 1 | 0 | true | 1.6 | 1 |

---

## 10. 泵组供回水温差/压差逻辑条件输入（group_alg_acac_diff）

> 针对单个泵组，objectId区分泵组实例。当前数据包含 7 个泵组：LDKZZ-01 至 LDKZZ-07

**objectId对应关系：**
- `Eg44030500028b322bd6b2e347c7a5325c41d15691b2` → LDKZZ-01
- `Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c` → LDKZZ-02
- `Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5` → LDKZZ-03
- `Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d` → LDKZZ-04
- `Eg440305000267464dab9355486b87fcd92ca17c91d8` → LDKZZ-05
- `Eg44030500029221e381a9224353862b7b0ee3d9c113` → LDKZZ-06
- `Eg44030500021b9c926900c042d5ac5dcbed69ca44c1` → LDKZZ-07

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 各泵组当前值 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-------------|------|
| 1 | 供回水温差默认设定值 | `alg_air_cooling_pump_temp_diff_default` | ℃ | 0-99 | 5 | 1 | true | 全部=5 | |
| 2 | 供回水温差设定值的上下限 | `alg_air_cooling_pump_temp_diff_threshold` | ℃ | 0-99 | 2,8 | 1 | false | 全部=2,8 | 范围值 |
| 3 | 供回水温差设定修改后保持时间 | `alg_air_cooling_pump_temp_diff_duration` | min | 0-1440 | 15 | 0 | true | 全部=15 | 5的倍数 |
| 4 | 供回水压差默认设定值 | `alg_air_cooling_pump_pres_diff_default` | kPa | 0-999 | 60 | 1 | true | 全部=60 | |
| 5 | 压差调整幅度的配置 | `alg_air_cooling_pump_pres_diff_range` | kPa | 0-999 | 10 | 1 | true | 全部=10 | |
| 6 | 供回水压差设定值的上下限 | `alg_air_cooling_pump_pres_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 全部=40,100 | 范围值 |
| 7 | 供回水压差设定修改后保持时间 | `alg_air_cooling_pump_pres_diff_duration` | min | 0-1440 | 15 | 0 | true | 全部=15 | 5的倍数 |
| 8 | 泵组控制模式 | `alg_air_cooling_pump_pump_control_mode` | / | / | 空 | 0 | true | LDKZZ-04=branchDetaPressSet，其余空 | 单选/枚举 |
| 9 | 温差超阈值持续时间 | `alg_air_cooling_temp_diff_beyond_duration` | min | 0-1440 | 15 | 0 | true | 全部=15 | 5的倍数 |
| 10 | 供水温度上限值 | `alg_air_cooling_temp_diff_upper` | ℃ | 0-99 | 13 | 0 | false | 全部=13 | |
| 11 | 供水温度超出标准可容忍时长 | `alg_air_cooling_pump_temp_overrun_time` | min | 0-1440 | 空 | 0 | false | 全部为空 | 允许为空 |
| 12 | 间歇供冷-支管供水温度上限 | `alg_air_cooling_intermittent_temp_upper` | ℃ | 0-99 | 15 | 1 | true | LDKZZ-02=15.6，其余=15 | |
| 13 | 间歇供冷-支管供水温差超上限容忍时长 | `alg_air_cooling_intermittent_duration` | min | 0-1440 | 30 | 0 | true | LDKZZ-02=35，其余=30 | |
| 14 | 供回水温差调整幅度配置 | `alg_air_cooling_pump_supply_return_water_temp_diff_conf` | ℃ | 0-99 | 1 | 0 | true | LDKZZ-02=15.5，其余=1 | 支持一位小数 |

---

## 11. 控制组频率约束（group_alg_acac_freq）

> 控制组维度，每个控制组下包含多个设备，每个设备有独立的频率调节范围。子Tab按 `tabObjectName` 区分控制组，实例按 `objectName` / `objectId` 区分设备

| 序号 | 控制组 | 设备实例 | 设备objectId | 页面字段 | 后端code | 单位 | 范围 | 当前值 | 默认值 | step | 编辑权限 |
|-----|--------|---------|-------------|---------|---------|-----|------|--------|-------|------|---------|
| 1 | 冷冻水泵控制组（一次泵组） | LDKZZ-01 | `Eg44030500028b322bd6b2e347c7a5325c41d15691b2` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 2 | 冷冻水泵控制组（一次泵组） | LDKZZ-02 | `Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 41,51 | 40,50 | 1 | true |
| 3 | 冷冻水泵控制组（一次泵组） | LDKZZ-03 | `Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 4 | 冷冻水泵控制组（一次泵组） | LDKZZ-04 | `Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 5 | 冷冻水泵控制组（一次泵组） | LDKZZ-05 | `Eg440305000267464dab9355486b87fcd92ca17c91d8` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 6 | 冷冻水泵控制组（一次泵组） | LDKZZ-06 | `Eg44030500029221e381a9224353862b7b0ee3d9c113` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 7 | 冷冻水泵控制组（一次泵组） | LDKZZ-07 | `Eg44030500021b9c926900c042d5ac5dcbed69ca44c1` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 8 | 冷冻水泵控制组（一次泵组） | LDKZZ-08 | `Eg4403050002a5da014c253e433b8f70a1999760c97d` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 9 | 冷冻水泵控制组（一次泵组） | LDKZZ-09 | `Eg4403050002716edf5540444a0eb71f86333717692a` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 10 | 冷冻水泵控制组（一次泵组） | LDKZZ-10 | `Eg440305000290e536a4d9dc44209bcd119f277b2508` | 频率调节范围 | `alg_air_cooling_pump_1_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 11 | 冷却水泵控制组 | LQKZZ-02 | `Eg44030500024a7a0bccef3d43e5a843d07b275e74fc` | 频率调节范围 | `alg_air_cooling_pump_acopc_freq_range` | Hz | 0-99 | 42,52 | 40,50 | 1 | true |
| 12 | 冷却水泵控制组 | LQKZZ-03 | `Eg440305000212de788ef7074fff80ef2b96da4aea9d` | 频率调节范围 | `alg_air_cooling_pump_acopc_freq_range` | Hz | 0-99 | 35,40 | 40,50 | 1 | true |
| 13 | 冷却塔控制组 | LQTKZZ-04 | `Eg4403050002347a11d740d34275aa32e8f55849f0cf` | 频率调节范围 | `alg_air_cooling_pump_acotc_freq_range` | Hz | 0-99 | 43,53 | 40,50 | 1 | true |
| 14 | 冷热共用水泵控制组（ACPPC） | LRKZZ-01 | `Eg9522457558c204db2bdb8d44d8b26645f8039f5b91` | 频率调节范围 | `alg_air_cooling_pump_acppc_freq_range` | Hz | 0-99 | 16,88 | 40,50 | 1 | true |

> 最新提交 `7157044fb`（2026-09-03，UYAI-1377）已将 `alg_air_cooling_pump_acppc_freq_range` 加入一位小数支持，区间下限和上限均可输入一位小数。

---

## 12. 室外湿球温度配置（group_alg_out_wet_ball_temp）

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 当前值 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|--------|-------|------|---------|------|
| 1 | 室外湿球温度 | `alg_air_cooling_wet_bulb_temp_range` | ℃ | 0-99 | 22,26.3 | 22,26 | 1 | true | 范围值，上限≥下限 |

---

## 13. 数据结构说明

### 13.1 后端返回数据字段

| 字段名 | 类型 | 说明 |
|-------|------|------|
| code | string | 参数唯一标识，与页面字段映射 |
| name | string | 参数中文名称，对应页面标签 |
| value | string | 当前值 |
| defaultValues | string | 默认值 |
| min | number | 最小值 |
| max | number | 最大值 |
| unit | string | 单位 |
| step | number | 步长，-1表示枚举选择 |
| hint | string | 提示信息 |
| desc | string | 字段业务描述说明 |
| group | string | 分组标识 |
| tab | string | 所属Tab页名称 |
| tabObjectName | string | 五级分类名称（子Tab，如"加机逻辑"/"免费冷开启"/控制组名称） |
| scene | string | 场景标识，均为 `alg` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值，展示时优先于value |
| objectId | string | 子系统/设备实例ID |
| objectName | string | 子系统/设备实例名称 |

### 13.2 value格式说明

- **单值**：直接存储数值，如 `"30"`
- **范围值**：`min,max` 格式，如 `"2,8"`、`"40,50"`
- **成对值**：`值,时长` 格式，如 `"15,30"`（温度阈值+持续时间）
- **布尔值**：`"true"` / `"false"`
- **枚举值**：如 `"是"` / `"否"`
- **复杂结构**：如冷机开启限制规则、流量需求配置、冷机间隔开启限制规则，JSON数组格式

### 13.3 group与页面区域对应关系

| group | 页面区域 | 实例维度 |
|-------|---------|---------|
| `group_alg_cooling_condition` | 供冷工况 | 冷站系统 |
| `group_alg_cool_store_condition` | 蓄冷工况 | 冷站系统 |
| `group_alg_cool_release_condition` | 放冷工况 | 冷站系统 |
| `group_alg_cool_free_condition` | 免费冷工况 | 冷站系统 |
| `group_alg_common_condition` | 通用工况 | 冷站系统 |
| `group_alg_acac_cold_out_temp` | 冷机出水温度设定逻辑条件输入 | 冷站系统 |
| `group_alg_acac_temp_press_diff` | 供回水温差/压差逻辑条件输入 | 冷站系统 |
| `group_alg_acac_diff` | 泵组供回水温差/压差逻辑条件输入 | 泵组 |
| `group_alg_acac_freq` | 控制组频率约束 | 控制组/设备 |
| `group_alg_out_wet_ball_temp` | 室外湿球温度配置 | 项目级 |

---

## 14. 查询与保存映射

### 14.1 查询

接口：`POST /shellConfig/query`，请求体 `{ scene: 'alg' }`。

返回结构为 `data[].groups[].items[]`，前端通过 `fillAcacSectionData` 按 `item.group` 分发到Tab6的10个区域；有实例的分组通过 `objectId` / `objectName`，有五级分类的通过 `tabObjectName` 生成二级Tab。

### 14.2 保存

接口：`POST /shellConfig/save`，请求体由 `updateshellConfigSave` 组装：

```json
{
  "scene": "alg",
  "groups": [
    {
      "group": "group_alg_cooling_condition",
      "items": [
        {
          "code": "alg_air_cooling_ele_iplr_max",
          "value": "90",
          "objectId": "Sy44030500028033be2d378c4568a63318d046e42637",
          "objectName": "中央空调供冷全系统"
        }
      ]
    }
  ]
}
```

保存时 `value` 由前端 `valueInputLeft` / `valueInputRight` 用逗号拼接；复杂结构（如开启限制规则）以 JSON 字符串提交；`code`、`objectId`、`objectName` 原样回传。

---

## 15. 关键文件索引

| 文件 | 作用 |
|------|------|
| `src/views/xshellConfiguration/configRight/algorithmLogic.vue` | Tab6（ACAC）模板，10个objectTemplate区块 |
| `src/views/xshellConfiguration/configRight/composables/useAlgorithmLogicSections.ts` | ACAC_SECTION_CONFIG、fillAcacSectionData、objectTabs二级Tab生成 |
| `src/views/xshellConfiguration/utils/tools.ts` | formatterValue 格式化、updateshellConfigSave 保存组装 |
| `src/views/xshellConfiguration/constants/constant.js` | code特殊行为：小数精度、步进、成对输入、复杂结构等 |
| `src/apis/xshellConfiguration.js` | API接口：shellConfigQuery/shellConfigSave |
| 华润万象天地返回JSON | `tab = 空调冷源自动需求计算的条件输入` 对应的10个group完整数据 |

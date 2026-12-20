# 空调冷热源自动需求计算条件输入 - 页面code映射关系梳理

> **数据来源**：华润万象天地（qa环境）完整返回数据

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 自动化需求计算条件输入 > **空调冷热源自动需求计算条件输入**」Tab页的前端展示字段与后端数据code的映射关系。

该Tab页对应 `src/views/xshellConfiguration/configRight/algorithmLogic.vue` 中的 `firstTabOn === '8'`（ACAI，空调冷热源），由 `ACAI_SECTION_CONFIG` 定义 **12 个分组区域**。数据经 `getShellConfigQuery('alg')` 查询 `/shellConfig/query` 后，通过 `fillAcaiSectionData` 分发到对应的 `xshellFormList`。

华润万象天地数据中该Tab共有 **12 个 group、106 条 item、106 个唯一 code**，所有分组均有数据。

---

## 2. 分组总览

| # | group | 页面区域 | 前端dataKey | 实例维度 | item数 |
|---|-------|---------|-------------|---------|--------|
| 1 | `group_alg_cooling_unit_num` | 供冷台数计算-供冷模式 | `acaiCoolingUnitCountData` | 冷热源系统 | 19 |
| 2 | `group_alg_cooling_supply_temp` | 供水温度设定-供冷模式 | `acaiCoolingSupplyTempData` | 冷热源系统 | 9 |
| 3 | `group_alg_cooling_safe_run` | 安全运行-供冷模式 | `acaiCoolingSafeData` | 冷热源系统 | 2 |
| 4 | `group_alg_cooling_temp_press_diff` | 供回水温差/压差逻辑条件输入-供冷模式 | `acaiCoolingTempPressDiffData` | 冷热源系统 | 9 |
| 5 | `group_alg_cooling_pump_diff` | 泵组供回水温差/压差逻辑条件输入-供冷模式 | `acaiCoolingPumpDiffData` | 泵组 | 9 |
| 6 | `group_alg_cooling_switch_set` | 开关设定-供热模式 | `acaiHeatingSwitchData` | 冷热源系统 | 1 |
| 7 | `group_alg_cooling_unit_num_hot` | 台数计算-供热模式 | `acaiHeatingUnitCountData` | 冷热源系统 | 19 |
| 8 | `group_alg_cooling_safe_run_hot` | 安全运行-供热模式 | `acaiHeatingSafeData` | 冷热源系统 | 3 |
| 9 | `group_alg_cooling_supply_temp_hot` | 供水温度设定-供热模式 | `acaiHeatingSupplyTempData` | 冷热源系统 | 8 |
| 10 | `group_alg_cooling_temp_press_diff_hot` | 供回水温差/压差逻辑条件输入-供热模式 | `acaiHeatingTempPressDiffData` | 冷热源系统 | 9 |
| 11 | `group_alg_cooling_pump_diff_hot` | 泵组供回水温差/压差逻辑条件输入-供热模式 | `acaiHeatingPumpDiffData` | 泵组 | 13 |
| 12 | `group_alg_cooling_common_condition` | 通用工况 | `acaiCommonConditionData` | 冷热源系统 | 5 |

**实例对应关系：**
- `Sy44030500028033be2d378c4568a63318d046e42640` → 中央空调冷热源全系统01
- `Eq4403050002d8bc52334c9e43a3a9903f99c9c82b19a` → LDB-W-1（泵组）

---

## 3. 供冷台数计算-供冷模式（group_alg_cooling_unit_num）

> 针对单个冷热源系统，objectId区分系统实例。子Tab：加机条件 / 间歇供冷加机 / 减机条件

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 子Tab | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|-------|------|
| 1 | 关机前禁止加机策略时长 | `alg_air_cooling_hot_add_forbid_duration` | min | 0-1440 | 30 | 35 | 0 | true | 加机条件 | 5的倍数 |
| 2 | 判断加机的负载率加权平均差值 P | `alg_air_cooling_hot_add_load_rate_p` | % | -100-100 | -3 | -4 | 1 | true | 加机条件 | |
| 3 | 判断加机的出水温度加权平均差值 M | `alg_air_cooling_hot_add_temp_m` | ℃ | 0-99 | 1 | 1.2 | 1 | true | 加机条件 | |
| 4 | 判断加开大机还是小机的加权平均差值 M'的范围 | `alg_air_cooling_hot_add_temp_m_range` | / | -10-10 | 2,1 | 2,1 | 1 | true | 加机条件 | 范围值 |
| 5 | 满足加机判断条件的持续时长 | `alg_air_cooling_hot_add_timing` | min | 0-1440 | 30 | 35 | 0 | true | 加机条件 | 5的倍数 |
| 6 | 判断未来空间数量占比过低的时长 | `alg_air_cooling_hot_add_space_low_time` | min | 0-1440 | 60 | 65 | 0 | true | 加机条件 | 5的倍数 |
| 7 | 加机后保持时间 | `alg_air_cooling_hot_add_hold_time` | min | 0-1440 | 30 | 25 | 0 | true | 加机条件 | 5的倍数 |
| 8 | 间歇供冷-机组全部停止后保持时间 | `alg_air_cooling_hot_stop_hold_duration` | min | 0-1440 | 30 | 35 | 0 | true | 间歇供冷加机 | 5的倍数 |
| 9 | 判断加机的负载率加权平均差值P间歇供冷-供水温度上限值与持续时间 | `alg_air_cooling_hot_add_tmax_duration` | ℃,min | 0-99;0-1440 | 15,30 | 15.2,25 | 1 | true | 间歇供冷加机 | 成对值，格式"温度,时长" |
| 10 | 未交付负载率的主机加权平均温度差值 M 及持续时间 | `alg_air_cooling_hot_no_load_rate` | ℃,min | -10-10;0-1440 | -1,30 | -2.3,35 | 1 | true | 减机条件 | 成对值 |
| 11 | 减机最低负载率判断阈值 | `alg_air_cooling_hot_low_sub` | % | 0-100 | 20 | 23 | 0 | true | 减机条件 | |
| 12 | 加权平均温度差值 M | `alg_air_cooling_hot_aver_temp` | ℃ | 0-99 | 1 | 1.2 | 1 | true | 减机条件 | |
| 13 | 多主机综合负载率阈值 | `alg_air_cooling_hot_mul_limit` | % | 0-100 | 80 | 82 | 0 | true | 减机条件 | |
| 14 | 开启单台主机减机的负载率阈值及持续时长 | `alg_air_cooling_hot_sub_limit_dur` | % | 0-100;0-1440 | 45,30 | 46,35 | 0 | true | 减机条件 | 成对值 |
| 15 | 高效负荷率阈值上限及持续时长 | `alg_air_cooling_hot_com_limit_dur` | % | 0-100;0-1440 | 85,30 | 76,30 | 0 | true | 减机条件 | 成对值 |
| 16 | 开单台主机时--关机前禁止减机策略时长 | `alg_air_cooling_hot_no_sub_chill_time` | min | 0-1440 | 45 | 50 | 0 | true | 减机条件 | 5的倍数 |
| 17 | 多主机按综合负载率减机阈值及持续时长 | `alg_air_cooling_hot_mul_time` | % | 0-100;0-1440 | 65,30 | 66,35 | 0 | true | 减机条件 | 成对值 |
| 18 | 减机后保持时间 | `alg_air_cooling_hot_sub_chill_duration` | min | 0-1440 | 30 | 25 | 0 | true | 减机条件 | 5的倍数 |
| 19 | 免费冷板换比开启冷机额定冷量偏高幅度 | `alg_air_cooling_hot_free_plate_exchanger_capacity` | % | 0-100 | 50 | 53 | 0 | true | 减机条件 | |

---

## 4. 供水温度设定-供冷模式（group_alg_cooling_supply_temp）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 制冷供水温度默认设定值 | `alg_air_cooling_hot_supply_water_temp_set` | ℃ | 0-99 | 10 | 10.2 | 1 | true | |
| 2 | 制冷供水温度设定值上下限 | `alg_air_cooling_hot_supply_water_temp_limit` | ℃ | 0-99 | 7,13 | 7.2,13.4 | 1 | true | 范围值，上限≥下限 |
| 3 | 加权平均负载率差值及持续时长 | `alg_air_cooling_hot_load_rate_diff_dur` | % | -100-100;0-1440 | -15,30 | -20,35 | 1 | true | 成对值 |
| 4 | 制冷供水温度设定调节幅度 | `alg_air_cooling_hot_supply_water_temp_adj` | ℃ | 0-99 | 1 | 1.5 | 1 | true | |
| 5 | 制冷供水温度设定修改后保持时间 | `alg_air_cooling_hot_supply_water_temp_hold` | min | 0-1440 | 30 | 35 | 0 | true | 5的倍数 |
| 6 | 制冷供水温度超出标准可容忍时长 | `alg_air_cooling_hot_supply_water_temp_overrun` | min | 0-1440 | 60 | 65 | 0 | true | 5的倍数 |
| 7 | 特殊空间 SS 下的制冷供水温度默认设定值 | `alg_air_cooling_hot_ss_supply_water_temp_set` | ℃ | 0-99 | 8 | 8.5 | 1 | true | |
| 8 | 特殊空间 SS 下的制冷供水温度差值ΔT | `alg_air_cooling_hot_ss_supply_water_temp_diff` | ℃ | 0-99 | 2 | 2.2 | 1 | true | |
| 9 | 特殊空间 SS 下的制冷供水温度设定修改后保持时间 | `alg_air_cooling_hot_ss_supply_water_temp_hold` | min | 0-1440 | 30 | 35 | 0 | true | 5的倍数 |

---

## 5. 安全运行-供冷模式（group_alg_cooling_safe_run）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 冷却水回水上限值 | `alg_air_cooling_hot_cooling_water_return_limit` | ℃ | 0-99 | 40 | 40.5 | 1 | true | |
| 2 | 冷却水回水上限值持续时间 | `alg_air_cooling_hot_cooling_water_return_hold` | min | 0-1440 | 30 | 35 | 0 | true | 5的倍数 |

---

## 6. 供回水温差/压差逻辑条件输入-供冷模式（group_alg_cooling_temp_press_diff）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 冷热水泵控制模式 | `alg_air_cooling_hot_cold_hot_water_pump_mode` | / | / | 空 | worstTerminalDetaPressSet | 0 | true | 单选/枚举 |
| 2 | 供回水温差默认设定值 | `alg_air_cooling_hot_temp_diff_set` | ℃ | 0-99 | 5 | 5.4 | 1 | true | |
| 3 | 供回水温差设定值的上下限 | `alg_air_cooling_hot_temp_diff_limit` | ℃ | 0-99 | 2,8 | 2.2,8.4 | 1 | true | 范围值，上限≥下限 |
| 4 | 供回水温差设定修改后保持时间 | `alg_air_cooling_hot_temp_diff_hold` | min | 0-1440 | 15 | 20 | 0 | true | 5的倍数 |
| 5 | 供回水温差调整幅度 | `alg_air_cooling_hot_temp_diff_adj` | ℃ | 0-99 | 1 | 1.2 | 1 | true | |
| 6 | 供回水压差默认设定值 | `alg_air_cooling_hot_pres_diff_set` | kPa | 0-999 | 60 | 60.3 | 1 | true | |
| 7 | 压差调整幅度的配置 | `alg_air_cooling_hot_pres_diff_adj` | kPa | 0-999 | 10 | 10.2 | 1 | true | |
| 8 | 制冷供回水压差设定值的上下限 | `alg_air_cooling_hot_pres_diff_limit` | kPa | 0-999 | 40,100 | 40.3,100.1 | 1 | true | 范围值，上限≥下限 |
| 9 | 供回水压差设定修改后保持时间 | `alg_air_cooling_hot_pres_diff_hold` | min | 0-1440 | 15 | 20 | 0 | true | 5的倍数 |

---

## 7. 泵组供回水温差/压差逻辑条件输入-供冷模式（group_alg_cooling_pump_diff）

> 针对单个泵组，objectId区分泵组实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 供回水温差默认设定值 | `alg_air_cooling_hot_pump_temp_diff_set` | ℃ | 0-99 | 5 | 5.4 | 1 | true | |
| 2 | 供回水温差设定值的上下限 | `alg_air_cooling_hot_pump_temp_diff_limit` | ℃ | 0-99 | 2,8 | 2.2,8.3 | 1 | true | 范围值，上限≥下限 |
| 3 | 供回水温差设定修改后保持时间 | `alg_air_cooling_hot_pump_temp_diff_hold` | min | 0-1440 | 15 | 20 | 0 | true | 5的倍数 |
| 4 | 供回水温差调整幅度 | `alg_air_cooling_hot_pump_temp_diff_adj` | ℃ | 0-99 | 1 | 1.3 | 1 | true | |
| 5 | 供回水压差默认设定值 | `alg_air_cooling_hot_pump_pres_diff_set` | kPa | 0-999 | 60 | 60.4 | 1 | true | |
| 6 | 压差调整幅度的配置 | `alg_air_cooling_hot_pump_pres_diff_adj` | kPa | 0-999 | 10 | 10.2 | 1 | true | |
| 7 | 供回水压差设定值的上下限 | `alg_air_cooling_hot_pump_pres_diff_limit` | kPa | 0-999 | 40,100 | 40.5,100.6 | 1 | true | 范围值，上限≥下限 |
| 8 | 供回水压差设定修改后保持时间 | `alg_air_cooling_hot_pump_pres_diff_hold` | min | 0-1440 | 15 | 15 | 0 | true | 5的倍数 |
| 9 | 泵组控制模式 | `alg_air_cooling_hot_pump_pump_control_mode` | / | / | 空 | branchDetaPressSet | 0 | true | 单选/枚举 |

---

## 8. 开关设定-供热模式（group_alg_cooling_switch_set）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 触发冻裂风险的室外低温阈值 | `alg_air_cooling_hot_outdoor_low_temp_threshold` | ℃ | 0-99 | 4 | 4.5 | 1 | true | |

---

## 9. 台数计算-供热模式（group_alg_cooling_unit_num_hot）

> 针对单个冷热源系统，objectId区分系统实例。子Tab：加机条件 / 间歇供热 / 减机条件

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 子Tab | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|-------|------|
| 1 | 间歇供热--关机前禁止加机策略时长 | `alg_air_cooling_hot_add_forbid_duration_h` | min | 0-1440 | 60 | 65 | 0 | true | 加机条件 | 5的倍数 |
| 2 | 判断加机的负载率加权平均差值 P | `alg_air_cooling_hot_add_load_rate_p_h` | % | -100-100 | -5 | -8 | 0 | true | 加机条件 | |
| 3 | 判断加机的出水温度加权平均差值 M | `alg_air_cooling_hot_add_temp_m_h` | ℃ | -10-10 | -5 | -5.6 | 1 | true | 加机条件 | |
| 4 | 判断加开大机还是小机的加权平均差值 M'的范围 | `alg_air_cooling_hot_add_temp_m_range_h` | / | -10-10 | 8,5 | 8,6 | 1 | true | 加机条件 | 范围值 |
| 5 | 满足加机判断条件的持续时长 | `alg_air_cooling_hot_add_timing_h` | min | 0-1440 | 30 | 35 | 0 | true | 加机条件 | 5的倍数 |
| 6 | 判断未来空间数量占比过低的时长 | `alg_air_cooling_hot_add_space_low_time_h` | min | 0-1440 | 60 | 65 | 0 | true | 加机条件 | 5的倍数 |
| 7 | 加机后台数保持时间 | `alg_air_cooling_hot_add_hold_time_h` | min | 0-1440 | 30 | 25 | 0 | true | 加机条件 | 5的倍数 |
| 8 | 防冻报警总管供水温度下限及持续时间 | `alg_air_cooling_hot_anti_freeze_temp_dur_h` | ℃,min | 0-99;0-1440 | 6,15 | 6.5,10 | 1 | true | 加机条件 | 成对值 |
| 9 | 主机台数为 0 大 0 小持续时长 | `alg_air_cooling_hot_zero_host_dur_h` | min | 0-1440 | 30 | 35 | 0 | true | 间歇供热 | 5的倍数 |
| 10 | 间歇供热总管供水温度下限及持续时间 | `alg_air_cooling_hot_heating_low_temp_dur_h` | ℃,min | 0-99;0-1440 | 36,30 | 36.6,25 | 1 | true | 间歇供热 | 成对值 |
| 11 | 未交付负载率的主机加权平均温度差值 M 及持续时间 | `alg_air_cooling_hot_no_load_rate_h` | ℃,min | 0-99;0-1440 | 4,30 | 4.5,25 | 1 | true | 减机条件 | 成对值 |
| 12 | 减机最低负载率判断阈值 | `alg_air_cooling_hot_low_sub_h` | % | 0-100 | 20 | 25 | 0 | true | 减机条件 | |
| 13 | 加权平均温度差值 M | `alg_air_cooling_hot_aver_temp_h` | ℃ | -10-10 | -1 | -1.7 | 1 | true | 减机条件 | |
| 14 | 多主机综合负载率阈值 | `alg_air_cooling_hot_mul_limit_h` | % | 0-100 | 85 | 89 | 0 | true | 减机条件 | |
| 15 | 开启单台主机减机的负载率阈值及持续时长 | `alg_air_cooling_hot_sub_limit_dur_h` | % | 0-100;0-1440 | 45,30 | 50,25 | 0 | true | 减机条件 | 成对值 |
| 16 | 高效负荷率阈值上限及持续时长 | `alg_air_cooling_hot_com_limit_dur_h` | % | 0-100;0-1440 | 85,30 | 86,35 | 0 | true | 减机条件 | 成对值 |
| 17 | 开单台主机时--关机前禁止减机策略时长 | `alg_air_cooling_hot_no_sub_chill_time_h` | min | 0-1440 | 45 | 50 | 0 | true | 减机条件 | 5的倍数 |
| 18 | 多主机按综合负载率减机阈值及持续时长 | `alg_air_cooling_hot_mul_time_h` | % | 0-100;0-1440 | 65,30 | 67,25 | 0 | true | 减机条件 | 成对值 |
| 19 | 减机后保持时间 | `alg_air_cooling_hot_sub_chill_duration_h` | min | 0-1440 | 30 | 25 | 0 | true | 减机条件 | 5的倍数 |

---

## 10. 安全运行-供热模式（group_alg_cooling_safe_run_hot）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 水地源热泵蒸发器进水温度平均值上限及持续时长 | `alg_air_cooling_hot_water_gshp_evap_inlet_temp_up_limit_h` | ℃,min | 0-99;0-1440 | 7,30 | 空 | 1 | true | 成对值 |
| 2 | 水地源热泵解除风险的下限值及持续时长 | `alg_air_cooling_hot_water_gshp_risk_relieve_low_limit_h` | ℃,min | 0-99;0-1440 | 9,30 | 空 | 1 | true | 成对值 |
| 3 | 空气源热泵工作室外温度下限 | `alg_air_cooling_hot_air_source_outdoor_temp_low_limit_h` | ℃ | 0-99 | 10 | 空 | 0 | true | |

---

## 11. 供水温度设定-供热模式（group_alg_cooling_supply_temp_hot）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 出水温度设定值的默认 | `alg_air_cooling_hot_heating_supply_temp_default` | ℃ | 0-99 | 40 | 40.6 | 1 | true | |
| 2 | 制热供水温度设定值的上下限 | `alg_air_cooling_hot_heating_supply_temp_limit` | ℃ | 0-99 | 35,50 | 35.2,50.4 | 1 | true | 范围值，上限≥下限 |
| 3 | 制热供水温度设定修改后保持时间 | `alg_air_cooling_hot_heating_supply_temp_hold_time` | min | 0-1440 | 30 | 25 | 0 | true | 5的倍数 |
| 4 | 制热供水温度设定调节幅度 | `alg_air_cooling_hot_heating_supply_temp_adjust` | ℃ | 0-99 | 2 | 2.2 | 1 | true | |
| 5 | 加权平均负载率差值及持续时长 | `alg_air_cooling_hot_heating_load_rate_diff_dur` | % | -100-100;0-1440 | -15,30 | -20,30 | 0 | true | 成对值 |
| 6 | 特殊空间 SS 下的制热供水温度设定修改后保持时间 | `alg_air_cooling_hot_special_space_heating_hold_time` | min | 0-1440 | 30 | 30 | 0 | true | 5的倍数 |
| 7 | 特殊空间 SS 下的制热供水温度默认设定值 | `alg_air_cooling_hot_special_space_heating_default` | ℃ | 0-99 | 40 | 40 | 1 | true | |
| 8 | 特殊空间 SS 下的制热供水温度差值ΔT | `alg_air_cooling_hot_special_space_heating_temp_diff` | ℃ | 0-99 | 4 | 4 | 1 | true | |

---

## 12. 供回水温差/压差逻辑条件输入-供热模式（group_alg_cooling_temp_press_diff_hot）

> 针对单个冷热源系统，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 冷热水泵控制模式 | `alg_air_cooling_hot_heating_pump_control_mode` | / | / | 空 | worstTerminalDetaPressSet | 0 | true | 单选/枚举 |
| 2 | 制热供回水温差设定值默认 | `alg_air_cooling_hot_heating_delta_temp_default` | ℃ | 0-99 | 5 | 5.2 | 1 | true | |
| 3 | 制热供回水温差设定值的上下限 | `alg_air_cooling_hot_heating_delta_temp_limit` | ℃ | 0-99 | 5,15 | 5.3,15.5 | 1 | true | 范围值，上限≥下限 |
| 4 | 制热供回水温差设定调整幅度 | `alg_air_cooling_hot_heating_delta_temp_adjust` | ℃ | 0-99 | 2 | 2.5 | 1 | true | |
| 5 | 供回水温差设定修改后保持时间 | `alg_air_cooling_hot_heating_delta_temp_hold_time` | min | 0-1440 | 30 | 25 | 0 | true | 5的倍数 |
| 6 | 制热供回水压差设定值默认 | `alg_air_cooling_hot_heating_delta_press_default` | kpa | 0-999 | 60 | 60.5 | 1 | true | |
| 7 | 制热供回水压差设定调整幅度 | `alg_air_cooling_hot_heating_delta_press_adjust` | kpa | 0-999 | 10 | 10.3 | 1 | true | |
| 8 | 制热供回水压差设定值的上下限 | `alg_air_cooling_hot_heating_delta_press_limit` | kpa | 0-999 | 40,100 | 40.4,100.3 | 1 | true | 范围值，上限≥下限 |
| 9 | 供回水压差设定修改后保持时间 | `alg_air_cooling_hot_heating_delta_press_hold_time` | min | 0-1440 | 15 | 10 | 0 | true | 5的倍数 |

---

## 13. 泵组供回水温差/压差逻辑条件输入-供热模式（group_alg_cooling_pump_diff_hot）

> 针对单个泵组，objectId区分泵组实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|------|
| 1 | 冷热水泵控制模式 | `alg_air_cooling_hot_branch_pump_control_mode` | / | / | 空 | worstTerminalDetaPressSet | 0 | true | 单选/枚举 |
| 2 | 间歇供冷 - 支管供水温度上限 | `alg_air_cooling_hot_intermittent_branch_temp_up` | ℃ | 0-99 | 15 | 15.3 | 1 | true | |
| 3 | 间歇供冷 - 支管供水温差超上限容忍时长 | `alg_air_cooling_hot_intermittent_branch_temp_up_tolerance` | min | 0-1440 | 30 | 25 | 0 | true | 5的倍数 |
| 4 | 间歇供热 - 支管供水温度下限 | `alg_air_cooling_hot_intermittent_heat_branch_temp_low` | ℃ | 0-99 | 30 | 30.3 | 1 | true | |
| 5 | 间歇供冷 - 支管供水温差低于下限容忍时长 | `alg_air_cooling_hot_intermittent_branch_temp_low_tolerance` | min | 0-1440 | 30 | 35 | 0 | true | 5的倍数 |
| 6 | 制热供回水温差设定值默认 | `alg_air_cooling_hot_branch_heating_delta_temp_default` | ℃ | 0-99 | 5 | 5.3 | 1 | true | |
| 7 | 制热供回水温差设定值的上下限 | `alg_air_cooling_hot_branch_heating_delta_temp_limit` | ℃ | 0-99 | 5,15 | 5.3,15.3 | 1 | true | 范围值，上限≥下限 |
| 8 | 制热供回水温差设定调整幅度 | `alg_air_cooling_hot_branch_heating_delta_temp_adjust` | ℃ | 0-99 | 2 | 2.3 | 1 | true | |
| 9 | 供回水温差设定修改后保持时间 | `alg_air_cooling_hot_branch_heating_delta_temp_hold_time` | min | 0-1440 | 30 | 25 | 0 | true | 5的倍数 |
| 10 | 制热供回水压差设定值默认 | `alg_air_cooling_hot_branch_heating_delta_press_default` | kpa | 0-999 | 60 | 60.3 | 1 | true | |
| 11 | 制热供回水压差设定调整幅度 | `alg_air_cooling_hot_branch_heating_delta_press_adjust` | kpa | 0-999 | 10 | 10.3 | 1 | true | |
| 12 | 制热供回水压差设定值的上下限 | `alg_air_cooling_hot_branch_heating_delta_press_limit` | kpa | 0-999 | 40,100 | 40.2,100.3 | 1 | true | 范围值，上限≥下限 |
| 13 | 供回水压差设定修改后保持时间 | `alg_air_cooling_hot_branch_heating_delta_press_hold_time` | min | 0-1440 | 15 | 15 | 0 | true | 5的倍数 |

---

## 14. 通用工况（group_alg_cooling_common_condition）

> 针对单个冷热源系统，objectId区分系统实例。子Tab：安全运行 / 高效运行

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | 当前值 | step | 编辑权限 | 子Tab | 备注 |
|-----|---------|---------|-----|------|-------|--------|------|---------|-------|------|
| 1 | 主机开启台数限制规则 | `alg_air_cooling_hot_host_unit_limit_rule` | / | / | 空 | JSON数组（3条规则） | 0 | true | 安全运行 | 复杂结构，多行动态表单 |
| 2 | 是否支持大小机同时开 | `alg_air_cooling_hot_support_big_small_host` | / | / | 空 | ACCCAC | 0 | true | 安全运行 | 单选/枚举 |
| 3 | 热泵散热平衡计算间隔时间 | `alg_air_cooling_hot_heat_balance_interval` | h | 0-17520 | 8760 | 8760 | 0 | true | 高效运行 | |
| 4 | 供冷失衡 | `alg_air_cooling_hot_cooling_imbalance` | / | 1-3 | 1.2 | 1.3 | 1 | true | 高效运行 | 前缀：散热Qc＞供冷Qd |
| 5 | 供热失衡 | `alg_air_cooling_hot_heating_imbalance` | / | 0-1 | 0.8 | 0.9 | 1 | true | 高效运行 | 前缀：散热Qc＜供冷Qd |

---

## 15. 数据结构说明

### 15.1 后端返回数据字段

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
| tabObjectName | string | 五级分类名称（子Tab，如"加机条件"/"间歇供热"/"减机条件"） |
| scene | string | 场景标识，均为 `alg` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值，展示时优先于value |
| objectId | string | 子系统/设备实例ID |
| objectName | string | 子系统/设备实例名称 |

### 15.2 value格式说明

- **单值**：直接存储数值，如 `"30"`
- **范围值**：`min,max` 格式，如 `"2,8"`、`"40,100"`
- **成对值**：`值,时长` 格式，如 `"15,30"`（温度阈值+持续时间）
- **枚举值**：如 `"是"` / `"否"`、`ACCCAC`、控制模式标识
- **复杂结构**：如主机开启台数限制规则，JSON数组格式

### 15.3 group与页面区域对应关系

| group | 页面区域 | 实例维度 |
|-------|---------|---------|
| `group_alg_cooling_unit_num` | 供冷台数计算-供冷模式 | 冷热源系统 |
| `group_alg_cooling_supply_temp` | 供水温度设定-供冷模式 | 冷热源系统 |
| `group_alg_cooling_safe_run` | 安全运行-供冷模式 | 冷热源系统 |
| `group_alg_cooling_temp_press_diff` | 供回水温差/压差逻辑条件输入-供冷模式 | 冷热源系统 |
| `group_alg_cooling_pump_diff` | 泵组供回水温差/压差逻辑条件输入-供冷模式 | 泵组 |
| `group_alg_cooling_switch_set` | 开关设定-供热模式 | 冷热源系统 |
| `group_alg_cooling_unit_num_hot` | 台数计算-供热模式 | 冷热源系统 |
| `group_alg_cooling_safe_run_hot` | 安全运行-供热模式 | 冷热源系统 |
| `group_alg_cooling_supply_temp_hot` | 供水温度设定-供热模式 | 冷热源系统 |
| `group_alg_cooling_temp_press_diff_hot` | 供回水温差/压差逻辑条件输入-供热模式 | 冷热源系统 |
| `group_alg_cooling_pump_diff_hot` | 泵组供回水温差/压差逻辑条件输入-供热模式 | 泵组 |
| `group_alg_cooling_common_condition` | 通用工况 | 冷热源系统 |

---

## 16. 查询与保存映射

### 16.1 查询

接口：`POST /shellConfig/query`，请求体 `{ scene: 'alg' }`。

返回结构为 `data[].groups[].items[]`，前端通过 `fillAcaiSectionData` 按 `item.group` 分发到Tab8的12个区域；有实例的分组通过 `objectId` / `objectName`，有五级分类的通过 `tabObjectName` 生成二级Tab。

### 16.2 保存

接口：`POST /shellConfig/save`，请求体由 `updateshellConfigSave` 组装：

```json
{
  "scene": "alg",
  "groups": [
    {
      "group": "group_alg_cooling_unit_num",
      "items": [
        {
          "code": "alg_air_cooling_hot_add_timing",
          "value": "35",
          "objectId": "Sy44030500028033be2d378c4568a63318d046e42640",
          "objectName": "中央空调冷热源全系统01"
        }
      ]
    }
  ]
}
```

保存时 `value` 由前端 `valueInputLeft` / `valueInputRight` 用逗号拼接；复杂结构（如主机开启台数限制规则）以 JSON 字符串提交；`code`、`objectId`、`objectName` 原样回传。

---

## 17. 关键文件索引

| 文件 | 作用 |
|------|------|
| `src/views/xshellConfiguration/configRight/algorithmLogic.vue` | Tab8（ACAI）模板，12个objectTemplate区块 |
| `src/views/xshellConfiguration/configRight/composables/useAlgorithmLogicSections.ts` | ACAI_SECTION_CONFIG、fillAcaiSectionData、objectTabs二级Tab生成 |
| `src/views/xshellConfiguration/utils/tools.ts` | formatterValue 格式化、updateshellConfigSave 保存组装 |
| `src/views/xshellConfiguration/constants/constant.js` | code特殊行为：小数精度、步进、成对输入、复杂结构等 |
| `src/apis/xshellConfiguration.js` | API接口：shellConfigQuery/shellConfigSave |
| 华润万象天地返回JSON | `tab = 空调冷热源自动计算条件输入` 对应的12个group完整数据 |

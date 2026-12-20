# 冷站自动需求计算的条件输入 - 页面code映射关系梳理

> **数据来源**：mock.json（qa环境TYXK）

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 自动化需求计算条件输入 > **冷站自动需求计算的条件输入**」Tab页的前端展示字段与后端数据code的映射关系。

---

## 2. 加减机逻辑条件输入（group_alg_add_subtract）

> 针对单个冷站，objectId区分系统实例

**objectId对应关系：**
- `Sy74803828241747160901841784834` → 大商业中央供冷系统
- `Sy9522457558bc35a120a9284e60872a0471770e3ba6` → 中央供冷系统#005

| 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 备注 |
|---------|---------|-----|------|-------|------|------|
| 冷机负载率最大值 | `alg_cooling_ele_iplr_max` | % | 0-100 | 90 | 1 | 如果无法获取到冷机负载率上限，取壳配置数值 |
| 满足加机判断条件的持续时长 | `alg_cooling_add_timing` | min | 0-1440 | 30 | 0 | 5的倍数 |
| 判断加开大机还是小机的加权平均差值M的范围 | `alg_cooling_add_average_M` | / | 0-10 | 2,1 | 1 | 范围值，格式"加开大机限值,加开小机限值" |
| 间歇供冷-冷机0大0小持续时间的判断 | `alg_cooling_00_timing` | min | 0-1440 | 30 | 0 | 5的倍数 |
| 间歇供冷-支管供水温度阈值 | `alg_cooling_branch_temp` | ℃ | 0-99 | 15 | 0 | |
| 间歇供冷-泵组连续不满足持续时长的判断 | `alg_cooling_pump_timing` | min | 0-1440 | 30 | 0 | 5的倍数 |
| 满足减机判断条件的持续时长 | `alg_cooling_sub_timing` | min | 0-1440 | 30 | 0 | 5的倍数 |
| 综合负载率阈值判断 | `alg_cooling_iplr_threshold` | % | 0-100 | 70 | 0 | 冷机的综合负载率低于阈值会触发减机判断 |
| 综合负载率合理范围配置 | `alg_cooling_iplr_rational_threshold` | % | 0-200 | 0,85 | 0 | 范围值，上限≥下限 |
| 最后一台冷机的负载率阈值判断 | `alg_cooling_last_cold_mach_threshold` | % | 0-100 | 50 | 0 | |
| 判断加机的平均负载率差值P的阈值 | `alg_cooling_iplr_maxplrset` | % | -100-0 | -5 | 1 | 用于判断冷机加机的前置条件之一 |
| 判断加机的平均温度偏差阈值M | `alg_cooling_evap_chill_out_temp` | ℃ | 0-99 | 1 | 1 | 用于判断冷机加机的前置条件之一 |
| 小机判断停机的负载率 | `alg_cooling_last_chill_s_num_threshold` | % | 0-100 | 40 | 0 | |
| 大机判断停机的负载率 | `alg_cooling_last_chill_l_num_threshold` | % | 0-100 | 40 | 0 | |
| 减机后保持时间 | `alg_cooling_sub_chill_continue_time` | min | 0-1440 | 30 | 0 | 5的倍数 |
| 加机后保持时间 | `alg_cooling_add_chill_continue_time` | min | 0-1440 | 30 | 0 | 5的倍数，避免连续加机 |
| 不能同时开启的冷机 | `alg_cooling_unable_same_time_cool` | / | / | / | 0 | 多选，最大开启数量为选中的冷机数量减1 |
| 是否支持同时开启大小机 | `alg_cooling_enable_same_time_cool` | / | 是/否 | 是 | -1 | 枚举 |
| 冷机负载率阈值初始判断 | `alg_cooling_chill_load_rate_threshold` | % | 0-100 | 20 | 0 | 防止冷机在刚开机的阶段影响减机逻辑 |
| 冷机间隔开启限制规则 | `alg_cooling_start_interval_rule` | s | 0-0 | 900 | 0 | 复杂结构，选择冷机范围+间隔时间 |
| 屏蔽所有控制指令 | `alg_cooling_shield_all_enabled` | / | / | true | 0 | 布尔，true=屏蔽 |
| 屏蔽台数整定逻辑 | `alg_cooling_shield_count_enabled` | / | / | false | 0 | 布尔，false=不屏蔽 |

---

## 3. 冷机出水温度设定逻辑条件输入（group_alg_cold_out_temp）

> 针对单个冷站，objectId区分系统实例

**objectId对应关系：**
- `Sy74803828241747160901841784834` → 大商业中央供冷系统
- `Sy9522457558bc35a120a9284e60872a0471770e3ba6` → 中央供冷系统#005

| 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 备注 |
|---------|---------|-----|------|-------|------|------|
| 出水温度设定值的默认 | `alg_cooling_out_temp_default` | ℃ | 0-99 | 10 | 1 | |
| 冷冻水出水温度设定值的上下限 | `alg_cooling_out_temp_threshold` | ℃ | 0-99 | 7,13 | 0 | 范围值，上限≥下限 |
| 出水温度设定修改后保持时间 | `alg_cooling_out_temp_high_timing` | min | 0-1440 | 30 | 0 | 5的倍数 |
| 供水温度超出标准可容忍时长 | `alg_cooling_out_temp_overrun_time` | min | 0-1440 | 66 | 0 | |
| 特殊空间SS下的出水温度设定修改后保持时间 | `alg_cooling_out_temp_ss_temp_set_time` | min | 0-9999 | 30 | 0 | |
| 特殊空间SS下的出水温度默认设定值 | `alg_cooling_out_temp_ss_temp_set_default_value` | ℃ | 0-99 | 8 | 0 | |
| 特殊空间SS下的出水温度差值△T | `alg_cooling_out_temp_ss_temp_set_diff_value` | ℃ | 0-99 | 2 | 0 | |

---

## 4. 供回水温差/压差逻辑条件输入（group_alg_coldhot_temp_press_diff_cool）

> 针对单个冷站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 备注 |
|---------|---------|-----|------|-------|------|------|
| 供回水温差设定值默认 | `alg_coldhot_system_cool_temp_diff_default` | ℃ | 0-99 | 5 | 1 | |
| 冷冻水供回水温差设定值的上下限 | `alg_coldhot_system_cool_temp_diff_threshold` | ℃ | 0-99 | 2,8 | 0 | 范围值，上限≥下限 |
| 供回水温差设定修改后保持时间 | `alg_coldhot_system_cool_temp_diff_high_timing` | min | 0-1440 | 15 | 0 | 5的倍数 |
| 供回水压差设定值默认 | `alg_coldhot_system_cool_press_diff_default` | kPa | 0-999 | 60 | 1 | |
| 压差调整幅度的配置 | `alg_coldhot_system_cool_press_diff_update` | kPa | 0-999 | 10 | 0 | |
| 冷冻水供回水压差设定值的上下限 | `alg_coldhot_system_cool_press_diff_threshold` | kPa | 0-999 | 40,100 | 0 | 范围值，上限≥下限 |
| 供回水压差设定修改后保持时间 | `alg_coldhot_system_cool_press_diff_high_timing` | min | 0-1440 | 15 | 0 | 5的倍数 |

---

## 5. 泵组供回水温差/压差逻辑条件输入（group_alg_diff）

> 针对单个泵组，objectId区分泵组实例

**objectId对应关系：**
- `一级一次泵组` → 一级一次泵组
- `Eg320105000313f1a74521374b5e9beccf0e2a5013e9` → LDKZZ-01
- `Eg32010500037790154a88b04344b4b6064807665224` → LDKZZ-02
- `Eg3201050003e74946d9f83b4e3184071e5c8d938af1` → LDKZZ-04

| 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 备注 |
|---------|---------|-----|------|-------|------|------|
| 供回水温差设定值默认 | `alg_cooling_temp_diff_default` | ℃ | 0-99 | 5 | 1 | |
| 冷冻水供回水温差设定值的上下限 | `alg_cooling_temp_diff_threshold` | ℃ | 0-99 | 2,8 | 0 | 范围值，上限≥下限 |
| 供回水温差设定修改后保持时间 | `alg_cooling_temp_diff_high_timing` | min | 0-1440 | 15 | 0 | 5的倍数 |
| 供回水压差设定值默认 | `alg_cooling_press_diff_default` | kPa | 0-999 | 60 | 1 | |
| 压差调整幅度的配置 | `alg_cooling_press_diff_update` | kPa | 0-999 | 10 | 0 | |
| 冷冻水供回水压差设定值的上下限 | `alg_cooling_press_diff_threshold` | kPa | 0-999 | 40,100 | 0 | 范围值，上限≥下限 |
| 供回水压差设定修改后保持时间 | `alg_cooling_press_diff_high_timing` | min | 0-1440 | 15 | 0 | 5的倍数 |
| 间歇供冷-支管供水温度阈值 | `alg_cooling_press_diff_temp_threshold` | ℃ | 0-99 | 15 | 1 | |
| 供水温度上限值 | `alg_cooling_press_diff_temp_upper` | ℃ | 0-99 | 13 | 1 | |
| 供水温度超出标准可容忍时长 | `alg_cooling_press_diff_temp_overrun_time` | min | 0-1440 | / | 0 | |

---

## 6. 控制组频率约束

> 控制组维度，每个控制组下包含多个设备，每个设备有独立的频率调节范围

**子系统Tab：**
- 冷却水泵控制组
- 冷冻水泵控制组（一次泵组）
- 冷却塔控制组

**设备列表（冷却水泵控制组示例）：** LQKZZ-04、LQKZZ-01、LQKZZ-02、LQKZZ-03

| 页面字段 | 后端code | 单位 | 范围 | 默认值 | 备注 |
|---------|---------|-----|------|-------|------|
| 频率调节范围 | `alg_cooling_freq_min` / `alg_cooling_freq_max` | Hz | 0-99 | 35.0-40.0（各设备不同） | LQKZZ-04: 55.0-66.0 |

---

## 7. 室外湿球温度配置（group_alg_out_wet_ball_temp_accc）

| 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 备注 |
|---------|---------|-----|------|-------|------|------|
| 室外湿球温度 | `alg_cooling_wet_bulb_temp_range` | ℃ | 0-99 | 22,26 | 1 | 范围值 |

---

## 8. 数据结构说明

### 8.1 后端返回数据字段

| 字段名 | 类型 | 说明 |
|-------|------|------|
| code | string | 参数唯一标识，与页面字段映射 |
| name | string | 参数中文名称，对应页面标签 |
| value | string | 当前值 |
| defaultValues | string | 默认值 |
| min | number | 最小值 |
| max | number | 最大值 |
| unit | string | 单位 |
| step | number | 步长，-1表示枚举选择，0表示无步长限制 |
| hint | string | 提示信息 |
| desc | string | 字段业务描述说明 |
| group | string | 分组标识 |
| tab | string | 所属Tab页名称 |
| tabObjectName | string | 可选，子分组名称（如"供冷工况配置"） |
| scene | string | 场景标识，均为 `alg` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值 |
| objectId | string | 可选，子系统/设备实例ID |
| objectName | string | 可选，子系统/设备实例名称 |

### 8.2 value格式说明

- **单值**：直接存储数值，如 `"30"`
- **范围值**：`min,max` 格式，如 `"2,8"`
- **布尔值**：`"true"` / `"false"`
- **枚举值**：字符串，如 `"是"` / `"否"`
- **复杂结构**：如冷机间隔开启限制规则，JSON数组格式

### 8.3 group与页面区域对应关系

| group | 页面区域 | 实例维度 |
|-------|---------|---------|
| `group_alg_add_subtract` | 加减机逻辑条件输入 | 冷站（objectId区分系统） |
| `group_alg_cold_out_temp` | 冷机出水温度设定逻辑条件输入 | 冷站（objectId区分系统） |
| `group_alg_coldhot_temp_press_diff_cool` | 供回水温差/压差逻辑条件输入 | 冷站（objectId区分系统） |
| `group_alg_diff` | 泵组供回水温差/压差逻辑条件输入 | 泵组（objectId区分泵组） |
| `group_alg_out_wet_ball_temp_accc` | 室外湿球温度配置 | 项目级 |

---

## 9. 全量Code清单

### 9.1 加减机逻辑条件输入（22个code）

| code | 说明 |
|------|------|
| `alg_cooling_ele_iplr_max` | 冷机负载率最大值 |
| `alg_cooling_add_timing` | 满足加机判断条件的持续时长 |
| `alg_cooling_add_average_M` | 判断加开大机还是小机的加权平均差值M的范围 |
| `alg_cooling_00_timing` | 间歇供冷-冷机0大0小持续时间的判断 |
| `alg_cooling_branch_temp` | 间歇供冷-支管供水温度阈值 |
| `alg_cooling_pump_timing` | 间歇供冷-泵组连续不满足持续时长的判断 |
| `alg_cooling_sub_timing` | 满足减机判断条件的持续时长 |
| `alg_cooling_iplr_threshold` | 综合负载率阈值判断 |
| `alg_cooling_iplr_rational_threshold` | 综合负载率合理范围配置 |
| `alg_cooling_last_cold_mach_threshold` | 最后一台冷机的负载率阈值判断 |
| `alg_cooling_iplr_maxplrset` | 判断加机的平均负载率差值P的阈值 |
| `alg_cooling_evap_chill_out_temp` | 判断加机的平均温度偏差阈值M |
| `alg_cooling_last_chill_s_num_threshold` | 小机判断停机的负载率 |
| `alg_cooling_last_chill_l_num_threshold` | 大机判断停机的负载率 |
| `alg_cooling_sub_chill_continue_time` | 减机后保持时间 |
| `alg_cooling_add_chill_continue_time` | 加机后保持时间 |
| `alg_cooling_unable_same_time_cool` | 不能同时开启的冷机 |
| `alg_cooling_enable_same_time_cool` | 是否支持同时开启大小机 |
| `alg_cooling_chill_load_rate_threshold` | 冷机负载率阈值初始判断 |
| `alg_cooling_start_interval_rule` | 冷机间隔开启限制规则 |
| `alg_cooling_shield_all_enabled` | 屏蔽所有控制指令 |
| `alg_cooling_shield_count_enabled` | 屏蔽台数整定逻辑 |

### 9.2 冷机出水温度设定逻辑条件输入（7个code）

| code | 说明 |
|------|------|
| `alg_cooling_out_temp_default` | 出水温度设定值的默认 |
| `alg_cooling_out_temp_threshold` | 冷冻水出水温度设定值的上下限 |
| `alg_cooling_out_temp_high_timing` | 出水温度设定修改后保持时间 |
| `alg_cooling_out_temp_overrun_time` | 供水温度超出标准可容忍时长 |
| `alg_cooling_out_temp_ss_temp_set_time` | 特殊空间SS下的出水温度设定修改后保持时间 |
| `alg_cooling_out_temp_ss_temp_set_default_value` | 特殊空间SS下的出水温度默认设定值 |
| `alg_cooling_out_temp_ss_temp_set_diff_value` | 特殊空间SS下的出水温度差值△T |

### 9.3 供回水温差/压差逻辑条件输入-冷站（7个code）

| code | 说明 |
|------|------|
| `alg_coldhot_system_cool_temp_diff_default` | 供回水温差设定值默认 |
| `alg_coldhot_system_cool_temp_diff_threshold` | 冷冻水供回水温差设定值的上下限 |
| `alg_coldhot_system_cool_temp_diff_high_timing` | 供回水温差设定修改后保持时间 |
| `alg_coldhot_system_cool_press_diff_default` | 供回水压差设定值默认 |
| `alg_coldhot_system_cool_press_diff_update` | 压差调整幅度的配置 |
| `alg_coldhot_system_cool_press_diff_threshold` | 冷冻水供回水压差设定值的上下限 |
| `alg_coldhot_system_cool_press_diff_high_timing` | 供回水压差设定修改后保持时间 |

### 9.4 泵组供回水温差/压差逻辑条件输入（10个code）

| code | 说明 |
|------|------|
| `alg_cooling_temp_diff_default` | 供回水温差设定值默认 |
| `alg_cooling_temp_diff_threshold` | 冷冻水供回水温差设定值的上下限 |
| `alg_cooling_temp_diff_high_timing` | 供回水温差设定修改后保持时间 |
| `alg_cooling_press_diff_default` | 供回水压差设定值默认 |
| `alg_cooling_press_diff_update` | 压差调整幅度的配置 |
| `alg_cooling_press_diff_threshold` | 冷冻水供回水压差设定值的上下限 |
| `alg_cooling_press_diff_high_timing` | 供回水压差设定修改后保持时间 |
| `alg_cooling_press_diff_temp_threshold` | 间歇供冷-支管供水温度阈值 |
| `alg_cooling_press_diff_temp_upper` | 供水温度上限值 |
| `alg_cooling_press_diff_temp_overrun_time` | 供水温度超出标准可容忍时长 |

### 9.5 室外湿球温度配置（1个code）

| code | 说明 |
|------|------|
| `alg_cooling_wet_bulb_temp_range` | 室外湿球温度 |

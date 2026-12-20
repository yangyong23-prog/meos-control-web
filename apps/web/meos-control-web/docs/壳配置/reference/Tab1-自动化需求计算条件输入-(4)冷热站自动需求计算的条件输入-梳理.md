# 冷热站自动需求计算的条件输入 - 页面code映射关系梳理

> **数据来源**：mock.json（qa环境）

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 自动化需求计算条件输入 > **冷热站自动需求计算的条件输入**」Tab页的前端展示字段与后端数据code的映射关系。

该Tab页对应 `src/views/xshellConfiguration/configRight/algorithmLogic.vue` 中的 `firstTabOn === '4'`（ACCI，冷热站）。页面包含 **8 个分组、148 条 item**，由 `getShellConfigQuery('alg')` 查询 `/shellConfig/query` 后按 `item.group` 分发到对应的 `xshellFormList`；有实例的分组通过 `objectId` / `objectName` 生成二级Tab。

---

## 2. 分组总览

| # | group | 页面区域 | 前端dataKey | 实例维度 | item数 |
|---|-------|---------|-------------|---------|--------|
| 1 | `group_alg_add_subtract_cold` | 加减机逻辑条件输入-供冷模式 | `addSubtractColdData` | 冷热站系统（objectId区分） | 34 |
| 2 | `group_alg_add_subtract_hot` | 加减机逻辑条件输入-供热模式 | `addSubtractHotData` | 冷热站系统（objectId区分） | 34 |
| 3 | `group_alg_cold_out_temp_cold` | 主机出水温度设定逻辑条件输入-供冷模式 | `coldOutTempColdData` | 冷热站系统（objectId区分） | 8 |
| 4 | `group_alg_cold_out_temp_hot` | 主机出水温度设定逻辑条件输入-供热模式 | `coldOutTempTempData` | 冷热站系统（objectId区分） | 8 |
| 5 | `group_alg_coldhot_temp_press_diff_cool` | 供回水温差/压差逻辑条件输入-供冷模式 | `coldhotTempPressDiffCoolData` | 冷热站系统（objectId区分） | 14 |
| 6 | `group_alg_coldhot_temp_press_diff_hot` | 供回水温差/压差逻辑条件输入-供热模式 | `coldhotTempPressDiffHotData` | 冷热站系统（objectId区分） | 14 |
| 7 | `group_alg_diff_cold` | 泵组供回水温差/压差逻辑条件输入-供冷模式 | `diffColdData` | 泵组（objectId区分泵组） | 18 |
| 8 | `group_alg_diff_hot` | 泵组供回水温差/压差逻辑条件输入-供热模式 | `diffHotData` | 泵组（objectId区分泵组） | 18 |

---

## 3. 加减机逻辑条件输入-供冷模式（group_alg_add_subtract_cold）

> 针对单个冷热站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 主机负载率最大值 | `alg_coldhot_ele_iplr_max` | % | 0-100 | 90 | 1 | true | |
| 2 | 满足加机判断条件的持续时长 | `alg_coldhot_add_timing` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 3 | 加机后保持时间 | `alg_coldhot_add_keep_timing` | min | 0-1440 | 30 | 0 | true | 避免连续加机 |
| 4 | 判断加开大机还是小机的加权平均差值M的范围 | `alg_coldhot_add_average_m` | / | 0-10 | 2,1 | 1 | true | 范围值，格式"加开大机限值,加开小机限值" |
| 5 | 间歇供冷-主机0大0小持续时间的判断 | `alg_coldhot_00_timing` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 6 | 间歇供冷-支管供水温度阈值 | `alg_coldhot_branch_temp` | ℃ | 0-99 | 15 | 0 | true | |
| 7 | 间歇供冷-泵组连续不满足持续时长的判断 | `alg_coldhot_pump_timing` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 8 | 满足减机判断条件的持续时长 | `alg_coldhot_sub_timing` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 9 | 减机后保持时间 | `alg_coldhot_sub_keep_timing` | min | 0-1440 | 30 | 0 | true | |
| 10 | 综合负载率阈值判断 | `alg_coldhot_iplr_threshold` | % | 0-100 | 70 | 0 | true | 低于阈值触发减机判断 |
| 11 | 综合负载率合理范围配置 | `alg_coldhot_iplr_rational_threshold` | % | 0-200 | 0,85 | 0 | true | 范围值，上限≥下限 |
| 12 | 是否支持同时开启大小机 | `alg_coldhot_enable_same_time_cool` | / | 是/否 | 是 | -1 | true | 枚举 |
| 13 | 主机负载率阈值初始判断 | `alg_coldhot_chill_load_rate_threshold` | % | 0-100 | 20 | 0 | true | |
| 14 | 判断加机的平均负载率差值P的阈值 | `alg_coldhot_add_chill_avg_load_rate_threshold` | % | -100-0 | -3 | 1 | true | |
| 15 | 判断加机的平均温度偏差阈值M | `alg_coldhot_add_chill_avg_temp_threshold` | ℃ | 0-99 | 1 | 1 | true | |
| 16 | 小机判断停机的负载率 | `alg_coldhot_subtract_chill_small_load_rate` | % | 0-100 | 40 | 0 | true | |
| 17 | 大机判断停机的负载率 | `alg_coldhot_subtract_chill_large_load_rate` | % | 0-100 | 40 | 0 | true | |

---

## 4. 加减机逻辑条件输入-供热模式（group_alg_add_subtract_hot）

> 针对单个冷热站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 主机负载率最大值 | `alg_coldhot_ele_iplr_max_heat` | % | 0-100 | 90 | 1 | true | 超市冷热源系统当前值95 |
| 2 | 加机后保持时间 | `alg_coldhot_add_keep_timing_heat` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 3 | 满足加机判断条件的持续时长 | `alg_coldhot_add_timing_heat` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 4 | 判断加开大机还是小机的加权平均差值M的范围 | `alg_coldhot_add_average_M_heat` | / | -10-0 | -5,-2 | 1 | true | 范围值，格式"加开大机限值,加开小机限值" |
| 5 | 间歇供热-主机0大0小持续时间的判断 | `alg_coldhot_00_timing_heat` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 6 | 间歇供热-支管供水温度阈值 | `alg_coldhot_branch_temp_heat` | ℃ | 0-99 | 30 | 0 | true | |
| 7 | 间歇供热-泵组连续不满足持续时长的判断 | `alg_coldhot_pump_timing_heat` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 8 | 满足减机判断条件的持续时长 | `alg_coldhot_sub_timing_heat` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 9 | 减机后保持时间 | `alg_coldhot_sub_keep_timing_heat` | min | 0-1440 | 30 | 0 | true | |
| 10 | 综合负载率阈值判断 | `alg_coldhot_iplr_threshold_heat` | % | 0-100 | 70 | 0 | true | |
| 11 | 综合负载率合理范围配置 | `alg_coldhot_iplr_rational_threshold_heat` | % | 0-200 | 0,85 | 0 | true | 范围值，上限≥下限 |
| 12 | 是否支持同时开启大小机 | `alg_coldhot_enable_same_time_cool_heat` | / | 是/否 | 是 | -1 | true | 枚举 |
| 13 | 主机负载率阈值初始判断 | `alg_coldhot_chill_load_rate_threshold_heat` | % | 0-100 | 20 | 0 | true | |
| 14 | 判断加机的平均负载率差值P的阈值 | `alg_coldhot_add_chill_avg_load_rate_threshold_heat` | % | -100-0 | -3 | 1 | true | |
| 15 | 判断加机的平均温度偏差阈值M | `alg_coldhot_supply_temp_set_heat` | ℃ | -99-99 | -2 | 1 | true | |
| 16 | 小机判断停机的负载率 | `alg_coldhot_subtract_chill_small_load_rate_heat` | % | 0-100 | 40 | 0 | true | |
| 17 | 大机判断停机的负载率 | `alg_coldhot_subtract_chill_large_load_rate_heat` | % | 0-100 | 40 | 0 | true | |

---

## 5. 主机出水温度设定逻辑条件输入-供冷模式（group_alg_cold_out_temp_cold）

> 针对单个冷热站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 出水温度设定值的默认 | `alg_coldhot_out_temp_default` | ℃ | 0-99 | 10 | 1 | true | |
| 2 | 冷冻水出水温度设定值的上下限 | `alg_coldhot_out_temp_threshold` | ℃ | 0-99 | 7,13 | 0 | false | 范围值，上限≥下限 |
| 3 | 出水温度设定修改后保持时间 | `alg_coldhot_out_temp_high_timing` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 4 | 供水温度超出标准可容忍时长 | `alg_coldhot_out_temp_overtrun_time` | min | 0-1440 | 空 | 0 | false | 允许为空 |

---

## 6. 主机出水温度设定逻辑条件输入-供热模式（group_alg_cold_out_temp_hot）

> 针对单个冷热站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 出水温度设定值的默认 | `alg_coldhot_out_temp_default_heat` | ℃ | 0-99 | 40 | 1 | true | |
| 2 | 冷冻水出水温度设定值的上下限 | `alg_coldhot_out_temp_threshold_heat` | ℃ | 0-99 | 30,50 | 0 | false | 范围值，上限≥下限 |
| 3 | 出水温度设定修改后保持时间 | `alg_coldhot_out_temp_high_timing_heat` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 4 | 供水温度超出标准可容忍时长 | `alg_coldhot_out_temp_overtrun_time_heat` | min | 0-1440 | 空 | 0 | false | 允许为空 |

---

## 7. 供回水温差/压差逻辑条件输入-供冷模式（group_alg_coldhot_temp_press_diff_cool）

> 针对单个冷热站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 供回水温差设定值默认 | `alg_coldhot_system_cool_temp_diff_default` | ℃ | 0-99 | 5 | 1 | true | |
| 2 | 冷冻水供回水温差设定值的上下限 | `alg_coldhot_system_cool_temp_diff_threshold` | ℃ | 0-99 | 2,8 | 0 | false | 范围值，上限≥下限 |
| 3 | 供回水温差设定修改后保持时间 | `alg_coldhot_system_cool_temp_diff_high_timing` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 4 | 供回水压差设定值默认 | `alg_coldhot_system_cool_press_diff_default` | kPa | 0-999 | 60 | 1 | true | |
| 5 | 压差调整幅度的配置 | `alg_coldhot_system_cool_press_diff_update` | kPa | 0-999 | 10 | 0 | true | |
| 6 | 冷冻水供回水压差设定值的上下限 | `alg_coldhot_system_cool_press_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 范围值，上限≥下限 |
| 7 | 供回水压差设定修改后保持时间 | `alg_coldhot_system_cool_press_diff_high_timing` | min | 0-1440 | 15 | 0 | true | 5的倍数 |

---

## 8. 供回水温差/压差逻辑条件输入-供热模式（group_alg_coldhot_temp_press_diff_hot）

> 针对单个冷热站，objectId区分系统实例

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 供回水温差设定值默认 | `alg_coldhot_system_hot_temp_diff_default` | ℃ | 0-99 | 10 | 1 | true | |
| 2 | 冷冻水供回水温差设定值的上下限 | `alg_coldhot_system_hot_temp_diff_threshold` | ℃ | 0-99 | 5,15 | 0 | false | 范围值，上限≥下限 |
| 3 | 供回水温差设定修改后保持时间 | `alg_coldhot_system_hot_temp_diff_high_timing` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 4 | 供回水压差设定值默认 | `alg_coldhot_system_hot_press_diff_default` | kPa | 0-999 | 60 | 1 | true | |
| 5 | 压差调整幅度的配置 | `alg_coldhot_system_hot_press_diff_update` | kPa | 0-999 | 10 | 0 | true | |
| 6 | 冷冻水供回水压差设定值的上下限 | `alg_coldhot_system_hot_press_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 范围值，上限≥下限 |
| 7 | 供回水压差设定修改后保持时间 | `alg_coldhot_system_hot_press_diff_high_timing` | min | 0-1440 | 15 | 0 | true | 5的倍数 |

---

## 9. 泵组供回水温差/压差逻辑条件输入-供冷模式（group_alg_diff_cold）

> 针对单个泵组，objectId区分泵组实例

**objectId对应关系：**
- `Eg9522457558c0fa2bf41f2848c3abd29c1de8416fbb` → LRKZZ-02
- `Eg9522457558c204db2bdb8d44d8b26645f8039f5b91` → LRKZZ-01

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 供回水温差设定值默认 | `alg_coldhot_temp_diff_default` | ℃ | 0-99 | 5 | 1 | true | |
| 2 | 冷冻水供回水温差设定值的上下限 | `alg_coldhot_temp_diff_threshold` | ℃ | 0-99 | 2,8 | 0 | false | 范围值，上限≥下限 |
| 3 | 供回水温差设定修改后保持时间 | `alg_coldhot_temp_diff_high_timing` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 4 | 供回水压差设定值默认 | `alg_coldhot_press_diff_default` | kPa | 0-999 | 60 | 1 | true | |
| 5 | 压差调整幅度的配置 | `alg_coldhot_press_diff_update` | kPa | 0-999 | 10 | 0 | true | |
| 6 | 冷冻水供回水压差设定值的上下限 | `alg_coldhot_press_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 范围值，上限≥下限 |
| 7 | 供回水压差设定修改后保持时间 | `alg_coldhot_press_diff_high_timing` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 8 | 供水温度上限值 | `alg_coldhot_press_diff_temp_upper` | ℃ | 0-99 | 13 | 1 | false | |
| 9 | 供水温度超出标准可容忍时长 | `alg_coldhot_press_diff_temp_overrun_time` | min | 0-1440 | 空 | 0 | false | 允许为空 |

---

## 10. 泵组供回水温差/压差逻辑条件输入-供热模式（group_alg_diff_hot）

> 针对单个泵组，objectId区分泵组实例

**objectId对应关系：**
- `Eg9522457558c0fa2bf41f2848c3abd29c1de8416fbb` → LRKZZ-02
- `Eg9522457558c204db2bdb8d44d8b26645f8039f5b91` → LRKZZ-01

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 供回水温差设定值默认 | `alg_coldhot_temp_diff_default_heat` | ℃ | 0-99 | 10 | 1 | true | |
| 2 | 冷冻水供回水温差设定值的上下限 | `alg_coldhot_temp_diff_threshold_heat` | ℃ | 0-99 | 5,15 | 0 | false | 范围值，上限≥下限 |
| 3 | 供回水温差设定修改后保持时间 | `alg_coldhot_temp_diff_high_timing_heat` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 4 | 供回水压差设定值默认 | `alg_coldhot_press_diff_default_heat` | kPa | 0-999 | 60 | 1 | true | |
| 5 | 压差调整幅度的配置 | `alg_coldhot_press_diff_update_heat` | kPa | 0-999 | 10 | 0 | true | |
| 6 | 冷冻水供回水压差设定值的上下限 | `alg_coldhot_press_diff_threshold_heat` | kPa | 0-999 | 40,100 | 0 | false | 范围值，上限≥下限 |
| 7 | 供回水压差设定修改后保持时间 | `alg_coldhot_press_diff_high_timing_heat` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 8 | 供水温度下限值 | `alg_coldhot_press_diff_temp_upper_heat` | ℃ | 0-99 | 13 | 1 | false | |
| 9 | 供水温度超出标准可容忍时长 | `alg_coldhot_press_diff_temp_overrun_time_heat` | min | 0-1440 | 空 | 0 | false | 允许为空 |

---

## 11. 数据结构说明

### 11.1 后端返回数据字段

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
| tabObjectName | string | 可选，五级分类名称，本Tab未使用 |
| scene | string | 场景标识，均为 `alg` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值，展示时优先于value |
| objectId | string | 子系统/设备实例ID |
| objectName | string | 子系统/设备实例名称 |

### 11.2 value格式说明

- **单值**：直接存储数值，如 `"30"`
- **范围值**：`min,max` 格式，如 `"2,8"`、`"-5,-2"`
- **枚举值**：字符串，如 `"是"` / `"否"`
- **空值**：可容忍时长为空字符串，前端允许为空

### 11.3 group与页面区域对应关系

| group | 页面区域 | 实例维度 |
|-------|---------|---------|
| `group_alg_add_subtract_cold` | 加减机逻辑条件输入-供冷模式 | 冷热站系统 |
| `group_alg_add_subtract_hot` | 加减机逻辑条件输入-供热模式 | 冷热站系统 |
| `group_alg_cold_out_temp_cold` | 主机出水温度设定逻辑条件输入-供冷模式 | 冷热站系统 |
| `group_alg_cold_out_temp_hot` | 主机出水温度设定逻辑条件输入-供热模式 | 冷热站系统 |
| `group_alg_coldhot_temp_press_diff_cool` | 供回水温差/压差逻辑条件输入-供冷模式 | 冷热站系统 |
| `group_alg_coldhot_temp_press_diff_hot` | 供回水温差/压差逻辑条件输入-供热模式 | 冷热站系统 |
| `group_alg_diff_cold` | 泵组供回水温差/压差逻辑条件输入-供冷模式 | 泵组 |
| `group_alg_diff_hot` | 泵组供回水温差/压差逻辑条件输入-供热模式 | 泵组 |

---

## 12. 查询与保存映射

### 12.1 查询

接口：`POST /shellConfig/query`，请求体 `{ scene: 'alg' }`。

返回结构为 `data[].groups[].items[]`，前端按 `item.group` 分发到Tab4的8个区域，再通过 `objectId` / `objectName` 生成二级Tab。

### 12.2 保存

接口：`POST /shellConfig/save`，请求体由 `updateshellConfigSave` 组装：

```json
{
  "scene": "alg",
  "groups": [
    {
      "group": "group_alg_add_subtract_cold",
      "items": [
        {
          "code": "alg_coldhot_ele_iplr_max",
          "value": "90",
          "objectId": "Sy95224575581806572459940352002",
          "objectName": "超市冷热源系统"
        }
      ]
    }
  ]
}
```

保存时 `value` 由前端 `valueInputLeft` / `valueInputRight` 用逗号拼接；`code`、`objectId`、`objectName` 原样回传。

---

## 13. 关键文件索引

| 文件 | 作用 |
|------|------|
| `src/views/xshellConfiguration/configRight/algorithmLogic.vue` | Tab4（ACCI）模板，8个objectTemplate区块及数据分发 |
| `src/views/xshellConfiguration/configRight/composables/useAlgorithmLogicSections.ts` | objectTabs 二级Tab生成、通用分发配置 |
| `src/views/xshellConfiguration/utils/tools.ts` | formatterValue 格式化、updateshellConfigSave 保存组装 |
| `src/views/xshellConfiguration/constants/constant.js` | code特殊行为：小数精度、步进、成对输入等 |
| `src/apis/xshellConfiguration.js` | API接口：shellConfigQuery/shellConfigSave |
| `mock.json` | 后端返回的原始数据结构，`tab = 冷热站自动需求计算的条件输入` 对应的8个group |

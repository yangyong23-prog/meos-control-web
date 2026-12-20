# 壳配置-控制逻辑条件输入-页面code映射关系梳理

> **数据来源**：后端真实数据来源于2026年07月29日14:40的qa环境华润置地-深圳万象天地-运行组专用

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 控制逻辑条件输入」页面中，前端展示字段与后端数据code的映射关系。

## 2. 页面结构概览

页面包含 **2个主Tab页**，每个Tab页下按设备类型/控制组分组展示参数配置项：

| 主Tab页 | tab标识 | 说明 |
|--------|--------|------|
| 末端控制逻辑条件输入 | `末端控制逻辑条件输入` | 末端设备控制逻辑参数 |
| 冷热源控制逻辑选机条件输入 | `控制逻辑选机条件输入` | 冷热源设备选机策略参数 |

---

## 3. 详细映射关系

### 3.1 末端控制逻辑条件输入

#### 3.1.1 空调机组控制逻辑条件输入

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 温度目标上限差值 | `control_vrv_temp_max` | ℃ | 0-99 | 单值 |
| 温度目标下限差值 | `control_vrv_temp_min` | ℃ | 0-99 | 单值 |
| 供冷送风温度差 | `control_vrv_cooling_temp_max` | ℃ | 0-99 | 单值 |
| 供热送风温度差 | `control_vrv_hot_temp_max` | ℃ | 0-99 | 单值 |
| 除湿送风温度差 | `control_vrv_wind_temp_max` | ℃ | 0-99 | 单值 |
| CO₂浓度目标上限差值 | `control_vrv_co2_max` | ppm | 0-9999 | 单值 |
| 相对湿度目标上限差值 | `control_vrv_humid_max` | % | 0-100 | 单值 |
| 防冻报警触发温度 | `control_vrv_freeze_temp` | ℃ | 0-99 | 单值 |
| 初效过滤器压差上限 | `control_vrv_pre_filter_max` | Pa | 0-999 | 单值 |
| 中效过滤器压差上限 | `control_vrv_mid_filter_max` | Pa | 0-999 | 单值 |
| 风机欠压比上限 | `control_vrv_low_vol_max` | % | 0-100 | 单值 |
| 新风阀开度偏差 | `control_vrv_fresh_air_offset` | % | 0-100 | 单值 |
| 回风阀开度偏差 | `control_vrv_return_air_offset` | % | 0-100 | 单值 |
| 冷水阀开度偏差 | `control_vrv_cooling_water_offset` | % | 0-100 | 单值 |

#### 3.1.2 风机盘管控制逻辑条件输入

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 温度目标上限差值 | `control_fan_temp_max` | ℃ | 0-99 | 单值 |
| 温度目标下限差值 | `control_fan_temp_min` | ℃ | 0-99 | 单值 |

#### 3.1.3 新风机组控制逻辑条件输入

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 温度目标上限差值 | `control_air_temp_max` | ℃ | 0-99 | 单值 |
| 烟囱温度目标上限差值 | `control_air_chimney_temp_max` | ℃ | 0-99 | 单值 |
| 供冷送风温度差 | `control_air_cooling_temp` | ℃ | 0-99 | 单值 |
| 防冻报警触发温度 | `control_air_freeze_temp` | ℃ | 0-99 | 单值 |
| 初效过滤器压差上限 | `control_air_pre_filter_max` | Pa | 0-999 | 单值 |
| 中效过滤器压差上限 | `control_air_mid_filter_max` | Pa | 0-999 | 单值 |
| 风机欠压比上限 | `control_air_low_vol_max` | % | 0-100 | 单值 |
| 新风阀开度偏差 | `control_air_fresh_air_offset` | % | 0-100 | 单值 |
| 冷水阀开度偏差 | `control_air_cooling_water_offset` | % | 0-100 | 单值 |

---

### 3.2 冷热源控制逻辑选机条件输入（控制逻辑选机条件输入）

#### 3.2.1 中央空调供冷全系统（ACAC）（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷机与热泵 | `control_select_air_cooling` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同系统 |

**objectId对应关系：**
- `Sy44030500028033be2d378c4568a63318d046e42637` → 中央空调供冷全系统（ACAC）

#### 3.2.2 中央空调供热全系统（ACAH）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 锅炉与热泵 | `control_select_air_hot` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |

#### 3.2.3 中央空调冷热源全系统（ACAI）（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷机与热泵 | `control_select_air_cooling_all` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同系统 |

**objectId对应关系：**
- `Sy44030500028033be2d378c4568a63318d046e42640` → 中央空调冷热源全系统01

#### 3.2.4 冷冻水泵控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷冻水泵 | `control_select_cool_pump_group_ACCCCP` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同泵组 |

**objectId对应关系：**
- `Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c` → LDKZZ-02
- `Eg44030500021b9c926900c042d5ac5dcbed69ca44c1` → LDKZZ-07
- `Eg440305000267464dab9355486b87fcd92ca17c91d8` → LDKZZ-05
- `Eg4403050002716edf5540444a0eb71f86333717692a` → LDKZZ-09
- `Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5` → LDKZZ-03
- `Eg44030500028b322bd6b2e347c7a5325c41d15691b2` → LDKZZ-01
- `Eg440305000290e536a4d9dc44209bcd119f277b2508` → LDKZZ-10
- `Eg44030500029221e381a9224353862b7b0ee3d9c113` → LDKZZ-06
- `Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d` → LDKZZ-04
- `Eg4403050002a5da014c253e433b8f70a1999760c97d` → LDKZZ-08

#### 3.2.5 冷却水泵控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷却水泵 | `control_select_chil_pump_group_ACCCOP` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同泵组 |

**objectId对应关系：**
- `Eg440305000212de788ef7074fff80ef2b96da4aea9d` → LQKZZ-03
- `Eg44030500024a7a0bccef3d43e5a843d07b275e74fc` → LQKZZ-02

#### 3.2.6 冷却塔控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷却塔风机 | `control_select_cool_tower_group_ACCCOT` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同系统 |

**objectId对应关系：**
- `Eg4403050002347a11d740d34275aa32e8f55849f0cf` → LQTKZZ-04

#### 3.2.7 供冷乙二醇泵控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 供冷乙二醇泵 | `control_select_cgly_pump_group_ACCCGP` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同泵组 |

**objectId对应关系：**
- `Eg440305000286810e82270640a1914aef6093ad34fd` → 蓄冰槽用乙二醇泵组
- `Eg44030500028e6bf152f47f4e61ae530d166d539a77` → 冷机用乙二醇泵组

#### 3.2.8 蓄冷热槽控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 蓄冷热槽循环泵 | `control_select_cool_hslo_group_ACCCST` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同系统 |

**objectId对应关系：**
- `Eg4403050002ec7df83cf09a4b1585fbf4560704ad39` → 蓄冷热槽控制组

#### 3.2.9 供热水泵控制组

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 供热水泵 | `control_select_hot_pump_group_ACCHHP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |

#### 3.2.10 冷热共用水泵控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷热水循环水泵 | `control_select_cool_hot_group_ACCHCH` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同系统 |

**objectId对应关系：**
- `Eq4403050002d8bc52334c9e43a3a9903f99c9c82b19a` → LDB-W-1

#### 3.2.11 中央冷热源系统（ACCI） ⚠️ 页面未消费

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 冷热水循环水泵 | `control_select_cold_hot_ACCHCH` | / | 累计运行时间/自控期间累计运行时间 | objectId区分不同系统 |

**objectId对应关系：**
- `Sy44030500021816732055208861698` → 风冷热泵系统

#### 3.2.12 中央供热系统（ACCH） ⚠️ 页面未消费

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 燃气锅炉 | `control_select_hot_ACCHGB` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 电锅炉 | `control_select_hot_ACCHEB` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 燃油锅炉 | `control_select_hot_ACCHFB` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 燃煤锅炉 | `control_select_hot_ACCHCB` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 供热水泵 | `control_select_hot_ACCHHP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 补水泵 | `control_select_hot_ACGEFP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |

#### 3.2.13 中央供冷系统（ACCC） ⚠️ 页面未消费

| 页面字段 | 后端code | 单位 | 选机策略 | 备注 |
|---------|---------|-----|---------|------|
| 离心式冷水机组 | `control_select_cooling_ACCCCC` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 螺杆式冷水机组 | `control_select_cooling_ACCCSC` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 吸收式冷水机组 | `control_select_cooling_ACCCAC` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 活塞式冷水机组 | `control_select_cooling_ACCCPC` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 供冷冷冻水泵 | `control_select_cooling_ACCCCP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 供冷冷却水泵 | `control_select_cooling_ACCCOP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 供冷乙二醇泵 | `control_select_cooling_ACCCGP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 蓄冷热槽循环泵 | `control_select_cooling_ACCCTP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 补水泵 | `control_select_cooling_ACGEFP` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |
| 冷却塔风机 | `control_select_cooling_ACCCOF` | / | 累计运行时间/自控期间累计运行时间 | 无objectId |

---

## 4. 数据结构说明

### 4.1 后端返回数据字段

| 字段名 | 类型 | 说明 |
|-------|------|------|
| code | string | 参数唯一标识，与页面字段映射 |
| name | string | 参数中文名称，对应页面标签 |
| value | string | 当前值 |
| defaultValues | string | 默认值 |
| min | number | 最小值（范围类型的下限边界） |
| max | number | 最大值（范围类型的上限边界） |
| unit | string | 单位 |
| hint | string | 提示信息 |
| desc | string | 字段业务描述说明 |
| group | string | 分组标识 |
| tab | string | 所属Tab页名称 |
| scene | string | 场景标识，当前均为 `control` |
| step | number | 步长，-1表示枚举选择 |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值 |
| objectId | string | 可选，子系统实例ID |
| objectName | string | 可选，子系统实例名称 |
| valSource | string | 可选，设备筛选条件（JSON格式） |

### 4.2 value格式说明

- **范围类型**：`min,max` 格式，如 `"6,15"` 表示范围 6~15
- **枚举类型**：固定值，如 `"accRunTime"` 表示累计运行时间，`"autoCtrlAccRunTime"` 表示自控期间累计运行时间

### 4.3 group与Tab对应关系

| group | tab | 页面分组 |
|-------|-----|---------|
| `group_control_vrv` | 末端控制逻辑条件输入 | 空调机组控制逻辑条件输入 |
| `group_control_fan` | 末端控制逻辑条件输入 | 风机盘管控制逻辑条件输入 |
| `group_control_air` | 末端控制逻辑条件输入 | 新风机组控制逻辑条件输入 |
| `group_control_air_cooling` | 控制逻辑选机条件输入 | 中央空调供冷全系统（ACAC） |
| `group_control_air_hot` | 控制逻辑选机条件输入 | 中央空调供热全系统（ACAH） |
| `group_control_cold_hot_all` | 控制逻辑选机条件输入 | 中央空调冷热源全系统（ACAI） |
| `group_control_cool_pump_group` | 控制逻辑选机条件输入 | 冷冻水泵控制组 |
| `group_control_chil_pump_group` | 控制逻辑选机条件输入 | 冷却水泵控制组 |
| `group_control_cool_tower_group` | 控制逻辑选机条件输入 | 冷却塔控制组 |
| `group_control_cgly_pump_group` | 控制逻辑选机条件输入 | 供冷乙二醇泵控制组 |
| `group_control_cool_hslo_group` | 控制逻辑选机条件输入 | 蓄冷热槽控制组 |
| `group_control_hot_pump_group` | 控制逻辑选机条件输入 | 供热水泵控制组 |
| `group_control_cool_hot_pump` | 控制逻辑选机条件输入 | 冷热共用水泵控制组 |
| `group_control_cold_hot` | 控制逻辑选机条件输入 | 中央冷热源系统（ACCI） ⚠️ 页面未消费 |
| `group_control_hot` | 控制逻辑选机条件输入 | 中央供热系统（ACCH） ⚠️ 页面未消费 |
| `group_control_cooling` | 控制逻辑选机条件输入 | 中央供冷系统（ACCC） ⚠️ 页面未消费 |

---

## 5. code命名规则

### 5.1 末端控制逻辑条件输入

| 前缀 | 含义 | 示例 |
|------|------|------|
| `control_vrv_*` | 空调机组控制参数 | `control_vrv_temp_max` |
| `control_fan_*` | 风机盘管控制参数 | `control_fan_temp_max` |
| `control_air_*` | 新风机组控制参数 | `control_air_temp_max` |

| 中段 | 含义 | 示例 |
|------|------|------|
| `temp` | 温度相关 | `control_vrv_temp_max` |
| `cooling` | 供冷相关 | `control_vrv_cooling_temp_max` |
| `hot` | 供热相关 | `control_vrv_hot_temp_max` |
| `co2` | CO₂浓度相关 | `control_vrv_co2_max` |
| `humid` | 湿度相关 | `control_vrv_humid_max` |
| `freeze` | 防冻相关 | `control_vrv_freeze_temp` |
| `filter` | 过滤器相关 | `control_vrv_pre_filter_max` |
| `offset` | 偏差值 | `control_vrv_fresh_air_offset` |

### 5.2 冷热源控制逻辑选机条件输入

| 前缀 | 含义 | 示例 |
|------|------|------|
| `control_select_*` | 选机策略参数 | `control_select_cooling_ACCCCC` |

| 后缀classCode | 含义 |
|--------------|------|
| `ACCCCC` | 离心式冷水机组 |
| `ACCCSC` | 螺杆式冷水机组 |
| `ACCCAC` | 吸收式冷水机组 |
| `ACCCPC` | 活塞式冷水机组 |
| `ACCCCP` | 冷冻水泵 |
| `ACCCOP` | 冷却水泵 |
| `ACCCGP` | 乙二醇泵 |
| `ACCCTP` | 蓄冷热槽循环泵 |
| `ACCCOF` | 冷却塔风机 |
| `ACCHCH` | 冷热水循环水泵 |
| `ACCHHP` | 供热水泵 |
| `ACGEFP` | 补水泵 |
| `ACCHGB` | 燃气锅炉 |
| `ACCHEB` | 电锅炉 |
| `ACCHFB` | 燃油锅炉 |
| `ACCHCB` | 燃煤锅炉 |

---

## 6. 选机策略枚举值

| 枚举值 | 含义 |
|-------|------|
| `accRunTime` | 累计运行时间 |
| `autoCtrlAccRunTime` | 自控期间累计运行时间 |

---

## 7. 全量Code清单

### 7.1 末端控制逻辑条件输入

| code | 说明 |
|------|------|
| `control_vrv_temp_max` | 空调机组温度目标上限差值 |
| `control_vrv_temp_min` | 空调机组温度目标下限差值 |
| `control_vrv_cooling_temp_max` | 空调机组供冷送风温度差 |
| `control_vrv_hot_temp_max` | 空调机组供热送风温度差 |
| `control_vrv_wind_temp_max` | 空调机组除湿送风温度差 |
| `control_vrv_co2_max` | 空调机组CO₂浓度目标上限差值 |
| `control_vrv_humid_max` | 空调机组相对湿度目标上限差值 |
| `control_vrv_freeze_temp` | 空调机组防冻报警触发温度 |
| `control_vrv_pre_filter_max` | 空调机组初效过滤器压差上限 |
| `control_vrv_mid_filter_max` | 空调机组中效过滤器压差上限 |
| `control_vrv_low_vol_max` | 空调机组风机欠压比上限 |
| `control_vrv_fresh_air_offset` | 空调机组新风阀开度偏差 |
| `control_vrv_return_air_offset` | 空调机组回风阀开度偏差 |
| `control_vrv_cooling_water_offset` | 空调机组冷水阀开度偏差 |
| `control_fan_temp_max` | 风机盘管温度目标上限差值 |
| `control_fan_temp_min` | 风机盘管温度目标下限差值 |
| `control_air_temp_max` | 新风机组温度目标上限差值 |
| `control_air_chimney_temp_max` | 新风机组烟囱温度目标上限差值 |
| `control_air_cooling_temp` | 新风机组供冷送风温度差 |
| `control_air_freeze_temp` | 新风机组防冻报警触发温度 |
| `control_air_pre_filter_max` | 新风机组初效过滤器压差上限 |
| `control_air_mid_filter_max` | 新风机组中效过滤器压差上限 |
| `control_air_low_vol_max` | 新风机组风机欠压比上限 |
| `control_air_fresh_air_offset` | 新风机组新风阀开度偏差 |
| `control_air_cooling_water_offset` | 新风机组冷水阀开度偏差 |

### 7.2 冷热源控制逻辑选机条件输入

| code | 说明 |
|------|------|
| `control_select_air_cooling` | 冷机与热泵（供冷全系统） |
| `control_select_air_cooling_all` | 冷机与热泵（冷热源全系统） |
| `control_select_cool_pump_group_ACCCCP` | 冷冻水泵 |
| `control_select_chil_pump_group_ACCCOP` | 冷却水泵 |
| `control_select_cool_tower_group_ACCCOT` | 冷却塔风机 |
| `control_select_cgly_pump_group_ACCCGP` | 供冷乙二醇泵 |
| `control_select_cool_hslo_group_ACCCST` | 蓄冷热槽循环泵 |
| `control_select_hot_pump_group_ACCHHP` | 供热水泵 |
| `control_select_cold_hot_ACCHCH` | 冷热水循环水泵（供热全系统） |
| `control_select_cool_hot_group_ACCHCH` | 冷热水循环水泵（LDB-W-1） |
| `control_select_air_hot` | 锅炉与热泵 |
| `control_select_hot_ACCHGB` | 燃气锅炉 |
| `control_select_hot_ACCHEB` | 电锅炉 |
| `control_select_hot_ACCHFB` | 燃油锅炉 |
| `control_select_hot_ACCHCB` | 燃煤锅炉 |
| `control_select_hot_ACCHHP` | 供热水泵（锅炉组） |
| `control_select_hot_ACGEFP` | 补水泵（锅炉组） |
| `control_select_cooling_ACCCCC` | 离心式冷水机组 |
| `control_select_cooling_ACCCSC` | 螺杆式冷水机组 |
| `control_select_cooling_ACCCAC` | 吸收式冷水机组 |
| `control_select_cooling_ACCCPC` | 活塞式冷水机组 |
| `control_select_cooling_ACCCCP` | 供冷冷冻水泵 |
| `control_select_cooling_ACCCOP` | 供冷冷却水泵 |
| `control_select_cooling_ACCCGP` | 供冷乙二醇泵 |
| `control_select_cooling_ACCCTP` | 蓄冷热槽循环泵 |
| `control_select_cooling_ACGEFP` | 补水泵（供冷系统） |
| `control_select_cooling_ACCCOF` | 冷却塔风机（供冷系统） |

# 壳配置-需求目标及控制参数前端输入条件-页面code映射关系梳理

> **数据来源**：后端真实数据来源于2026年07月29日14:40的qa环境TYXK

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 需求目标及控制参数前端输入条件」页面中，前端展示字段与后端数据code的映射关系。

## 2. 页面结构概览

页面包含 **5个Tab页**，每个Tab页下按设备类型/控制组分组展示参数配置项：

| Tab页 | group前缀 | 说明 |
|-------|----------|------|
| 冷站策略干预 | `group_policy_site_cooling` / `group_policy_site_pump` | 冷站整体策略级参数 |
| 冷站系统及设备控制 | `group_policy_device_cooling` / `group_policy_device_*` | 冷站设备级参数 |
| 冷热站策略干预 | `group_policy_site_cooling_hot` / `group_policy_site_pump_cold_hot` | 冷热站整体策略级参数 |
| 冷热站系统及设备控制 | `group_policy_device_cooling_hot` / `group_policy_device_*` | 冷热站设备级参数 |
| 末端控制干预 | `group_policy_end_*` | 末端设备控制参数 |

---

## 3. 详细映射关系

### 3.1 冷站策略干预

#### 3.1.1 中央供冷系统（子系统Tab）

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 大冷机开启台数设定 | `policy_site_cooling_machine_large` | 台 | 0-3 | 含objectId区分不同冷站 |
| 小冷机开启台数设定 | `policy_site_cooling_machine_small` | 台 | 0-1 | 含objectId区分不同冷站 |
| 冷冻水供水温度设定 | `policy_site_cooling_water_temp` | ℃ | 0-99 | 范围值，上限≥下限 |

**objectId对应关系：**
- `Sy74803828241747160901841784834` → 大商业中央供冷系统
- `Sy9522457558bc35a120a9284e60872a0471770e3ba6` → 中央供冷系统#005

#### 3.1.2 冷冻水泵控制组（子系统Tab）

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 对应支路供回水温差设定 | `policy_site_cooling_return_water_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 对应支路供回水压差设定 | `policy_site_pump_return_water_vol` | kPa | 0-999 | 范围值，上限≥下限 |

**objectId对应关系（泵组）：**
- 无objectId → 一级一次泵组
- `Eg320105000313f1a74521374b5e9beccf0e2a5013e9` → LDKZZ-01
- `Eg32010500037790154a88b04344b4b6064807665224` → LDKZZ-02
- `Eg3201050003e74946d9f83b4e3184071e5c8d938af1` → LDKZZ-04
- `Eg3201050003f463ec3f88fb440fb5c37c253346ab33` → LDKZZ-03

---

### 3.2 冷站系统及设备控制

#### 3.2.1 中央供冷系统（子系统Tab）

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 冷机冷却水进水温度设定 | `policy_device_cooling_machine_water_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 分集水器压差设定 | `policy_device_cooling_water_vol` | kPa | 0-999 | 范围值，上限≥下限 |

**objectId对应关系：**
- `Sy74803828241747160901841784834` → 大商业中央供冷系统
- `Sy9522457558bc35a120a9284e60872a0471770e3ba6` → 中央供冷系统#005

#### 3.2.2 压缩式冷水机组

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 蒸发器出口水温设定 | `policy_device_chiller_water_temp` | ℃ | 0-99 | 范围值，上限≥下限 |

#### 3.2.3 冷却塔风机

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 设备频率设定 | `policy_device_fan_freq` | Hz | 0-99 | 范围值，上限≥下限 |

#### 3.2.4 冷冻水泵

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 设备频率设定 | `policy_device_pump_freq` | Hz | 0-99 | 范围值，上限≥下限 |

#### 3.2.5 调节水阀

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 开度设定 | `policy_device_valve_degree` | % | 0-100 | 范围值，上限≥下限 |

---

### 3.3 冷热站策略干预

#### 3.3.1 中央冷热源系统（子系统Tab）

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 空气源热泵控制组开启数量设定 | `policy_site_coldhot_machine_count` | 台 | 0-0 | 含objectId区分不同系统 |
| 制冷供水温度设定 | `policy_site_coldhot_cold_temp_set` | ℃ | 0-99 | 范围值，上限≥下限 |
| 制热供水温度设定 | `policy_site_coldhot_heat_temp_set` | ℃ | 0-99 | 范围值，上限≥下限 |

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

#### 3.3.2 冷热共用水泵控制组

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 供回水温差设定 | `policy_site_coldhot_temp_diff` | ℃ | 0-99 | 范围值，上限≥下限 |
| 供回水压差设定 | `policy_site_coldhot_press_diff` | kPa | 0-999 | 范围值，上限≥下限 |

---

### 3.4 冷热站系统及设备控制

#### 3.4.1 中央冷热源系统（子系统Tab）

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 分集水器压差设定 | `policy_device_coldhot_water_vol` | kPa | 0-999 | 范围值，上限≥下限 |

**objectId对应关系：**
- `Sy95224575581806572459940352002` → 超市冷热源系统
- `SyPj952245755820260708ACCI002` → 中央冷热源系统-测试

#### 3.4.2 空气源热泵控制组

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 制冷供水温度设定 | `policy_device_coldhot_water_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 制热供水温度设定 | `policy_device_coldhot_heat_temp` | ℃ | 0-99 | 范围值，上限≥下限 |

#### 3.4.3 循环泵

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 设备频率设定 | `policy_device_coldhot_freq` | Hz | 0-99 | 范围值，上限≥下限 |

#### 3.4.4 调节水阀

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 开度设定 | `policy_device_coldhot_valve_degree` | % | 0-100 | 范围值，上限≥下限 |

---

### 3.5 末端控制干预

#### 3.5.1 新风机组

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 冷水阀开度设定 | `policy_end_air_valve_degree` | % | 0-100 | 范围值，上限≥下限 |
| 服务区域目标CO₂浓度设定 | `policy_end_air_area_co2` | ppm | 0-9999 | 范围值，上限≥下限 |
| 服务区域目标温度设定 | `policy_end_air_area_temp` | ℃ | 0-99 | 范围值，上限≥下限 |

#### 3.5.2 空调机组-卧式

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 服务区域目标温度设定 | `policy_end_vrvh_area_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 服务区域目标CO₂浓度设定 | `policy_end_vrvh_area_co2` | ppm | 0-9999 | 范围值，上限≥下限 |
| 冷水阀开度设定 | `policy_end_vrvh_valve_degree` | % | 0-100 | 范围值，上限≥下限 |
| 新风阀开度设定 | `policy_end_vrvh_fresh_air_degree` | % | 0-100 | 范围值，上限≥下限 |
| 回风阀开度设定 | `policy_end_vrvh_return_air_degree` | % | 0-100 | 范围值，上限≥下限 |
| 送风机频率设定 | `policy_end_vrvh_wind_freq` | Hz | 0-99 | 范围值，上限≥下限 |

#### 3.5.3 空调机组-吊式

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 服务区域目标温度设定 | `policy_end_vrvv_area_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 冷水阀开度设定 | `policy_end_vrvv_valve_degree` | % | 0-100 | 范围值，上限≥下限 |

#### 3.5.4 风机盘管

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 服务区域目标温度设定 | `policy_end_fcu_area_temp` | ℃ | 0-99 | 范围值，上限≥下限 |

---

## 4. 数据结构说明

### 4.1 后端返回数据字段

| 字段名 | 类型 | 说明 |
|-------|------|------|
| code | string | 参数唯一标识，与页面字段映射 |
| name | string | 参数中文名称，对应页面标签 |
| value | string | 当前值，范围类型为 `min,max` 格式 |
| defaultValues | string | 默认值，范围类型为 `min,max` 格式 |
| min | number | 单值最小值（范围类型的下限边界） |
| max | number | 单值最大值（范围类型的上限边界） |
| unit | string | 单位 |
| hint | string | 提示信息，如"范围(0-99)，上限≥下限" |
| group | string | 分组标识 |
| tab | string | 所属Tab页名称 |
| scene | string | 场景标识，当前均为 `policy` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值 |
| objectId | string | 可选，子系统实例ID |
| objectName | string | 可选，子系统实例名称 |

### 4.2 value格式说明

- **单值类型**：直接存储数值，如 `"3"`
- **范围类型**：`min,max` 格式，如 `"6,15"` 表示范围 6~15

### 4.3 group与Tab对应关系

| group | tab |
|-------|-----|
| `group_policy_site_cooling` | 冷站策略干预 |
| `group_policy_site_pump` | 冷站策略干预 |
| `group_policy_device_cooling` | 冷站系统及设备控制 |
| `group_policy_device_chiller` | 冷站系统及设备控制 |
| `group_policy_device_fan` | 冷站系统及设备控制 |
| `group_policy_device_pump` | 冷站系统及设备控制 |
| `group_policy_device_valve` | 冷站系统及设备控制 |
| `group_policy_site_cooling_hot` | 冷热站策略干预 |
| `group_policy_site_pump_cold_hot` | 冷热站策略干预 |
| `group_policy_device_cooling_hot` | 冷热站系统及设备控制 |
| `group_policy_device_hot_pump` | 冷热站系统及设备控制 |
| `group_policy_device_circulat_pump` | 冷热站系统及设备控制 |
| `group_policy_device_regulat_water` | 冷热站系统及设备控制 |
| `group_policy_end_air` | 末端控制干预 |
| `group_policy_end_vrvh` | 末端控制干预 |
| `group_policy_end_vrvv` | 末端控制干预 |
| `group_policy_end_fcu` | 末端控制干预 |

---

## 5. code命名规则

| 前缀 | 含义 | 示例 |
|------|------|------|
| `policy_site_*` | 策略级（Site）参数 | `policy_site_cooling_machine_large` |
| `policy_device_*` | 设备级（Device）参数 | `policy_device_chiller_water_temp` |
| `policy_end_*` | 末端（End）设备参数 | `policy_end_vrvh_area_temp` |

| 中段 | 含义 | 示例 |
|------|------|------|
| `cooling` | 冷站相关 | `policy_site_cooling_machine_large` |
| `coldhot` | 冷热站相关 | `policy_device_coldhot_water_temp` |
| `air` | 新风机组 | `policy_end_air_valve_degree` |
| `vrvh` | 空调机组-卧式 | `policy_end_vrvh_area_temp` |
| `vrvv` | 空调机组-吊式 | `policy_end_vrvv_area_temp` |
| `fcu` | 风机盘管 | `policy_end_fcu_area_temp` |
| `pump` | 水泵 | `policy_device_pump_freq` |
| `fan` | 风机 | `policy_device_fan_freq` |
| `chiller` | 冷水机组 | `policy_device_chiller_water_temp` |
| `valve` | 阀门 | `policy_device_valve_degree` |

---

## 6. 全量Code清单

### 6.1 冷站策略干预

| code | 说明 |
|------|------|
| `policy_site_cooling_machine_large` | 大冷机开启台数设定 |
| `policy_site_cooling_machine_small` | 小冷机开启台数设定 |
| `policy_site_cooling_water_temp` | 冷冻水供水温度设定 |
| `policy_site_cooling_return_water_temp` | 对应支路供回水温差设定 |
| `policy_site_pump_return_water_vol` | 对应支路供回水压差设定 |

### 6.2 冷站系统及设备控制

| code | 说明 |
|------|------|
| `policy_device_cooling_machine_water_temp` | 冷机冷却水进水温度设定 |
| `policy_device_cooling_water_vol` | 分集水器压差设定 |
| `policy_device_chiller_water_temp` | 蒸发器出口水温设定 |
| `policy_device_fan_freq` | 冷却塔风机设备频率设定 |
| `policy_device_pump_freq` | 冷冻水泵设备频率设定 |
| `policy_device_valve_degree` | 调节水阀开度设定 |

### 6.3 冷热站策略干预

| code | 说明 |
|------|------|
| `policy_site_coldhot_machine_count` | 空气源热泵控制组开启数量设定 |
| `policy_site_coldhot_cold_temp_set` | 制冷供水温度设定 |
| `policy_site_coldhot_heat_temp_set` | 制热供水温度设定 |
| `policy_site_coldhot_temp_diff` | 供回水温差设定 |
| `policy_site_coldhot_press_diff` | 供回水压差设定 |

### 6.4 冷热站系统及设备控制

| code | 说明 |
|------|------|
| `policy_device_coldhot_water_vol` | 分集水器压差设定 |
| `policy_device_coldhot_water_temp` | 制冷供水温度设定 |
| `policy_device_coldhot_heat_temp` | 制热供水温度设定 |
| `policy_device_coldhot_freq` | 循环泵设备频率设定 |
| `policy_device_coldhot_valve_degree` | 调节水阀开度设定 |

### 6.5 末端控制干预

| code | 说明 |
|------|------|
| `policy_end_air_valve_degree` | 新风机组冷水阀开度设定 |
| `policy_end_air_area_co2` | 新风机组服务区域目标CO₂浓度设定 |
| `policy_end_air_area_temp` | 新风机组服务区域目标温度设定 |
| `policy_end_vrvh_area_temp` | 空调机组-卧式服务区域目标温度设定 |
| `policy_end_vrvh_area_co2` | 空调机组-卧式服务区域目标CO₂浓度设定 |
| `policy_end_vrvh_valve_degree` | 空调机组-卧式冷水阀开度设定 |
| `policy_end_vrvh_fresh_air_degree` | 空调机组-卧式新风阀开度设定 |
| `policy_end_vrvh_return_air_degree` | 空调机组-卧式回风阀开度设定 |
| `policy_end_vrvh_wind_freq` | 空调机组-卧式送风机频率设定 |
| `policy_end_vrvv_area_temp` | 空调机组-吊式服务区域目标温度设定 |
| `policy_end_vrvv_valve_degree` | 空调机组-吊式冷水阀开度设定 |
| `policy_end_fcu_area_temp` | 风机盘管服务区域目标温度设定 |

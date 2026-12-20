# 壳配置-空间需求输入条件-页面code映射关系梳理

> **数据来源**：后端真实数据来源于2026年07月29日14:40的qa环境TYXK

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 空间需求输入条件」页面中，前端展示字段与后端数据code的映射关系。

## 2. 页面结构概览

页面包含 **1个分组**：空间品质需求输入条件，无Tab页切换，直接展示所有参数配置项。

| 分组 | group | 说明 |
|------|-------|------|
| 空间品质需求输入条件 | `group_space_quality` | 空间环境品质相关参数 |

---

## 3. 详细映射关系

### 3.1 空间品质需求输入条件

| 页面字段 | 后端code | 单位 | 范围 | 备注 |
|---------|---------|-----|------|------|
| 供冷温度上限值 | `space_quality_cooling_temp_max` | ℃ | 0-99 | 范围值，上限≥下限 |
| 供冷温度目标值 | `space_quality_cooling_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 供冷蓄冷值 | `space_quality_cooling_storage` | ℃ | 0-99 | 范围值，上限≥下限 |
| 供热温度下限值 | `space_quality_hot_temp_min` | ℃ | 0-99 | 范围值，上限≥下限 |
| 供热温度目标值 | `space_quality_hot_temp` | ℃ | 0-99 | 范围值，上限≥下限 |
| 供热蓄热值 | `space_quality_hot_storage` | ℃ | 0-99 | 范围值，上限≥下限 |
| CO₂浓度上限值 | `space_quality_co2_max` | ppm | 0-9999 | 范围值，上限≥下限 |
| CO₂浓度目标值 | `space_quality_co2` | ppm | 0-9999 | 范围值，上限≥下限 |

---

## 4. 字段业务说明

| 字段 | 业务含义 |
|------|---------|
| 供冷温度上限值 | 供冷季在电价或碳因子较高时，温度目标值可以被突破的上限值 |
| 供冷温度目标值 | 资管承诺给租户的供冷季控制标准 |
| 供冷蓄冷值 | 供冷季在电价或碳因子较低时，要向空间蓄冷，空间能达到的最低温度 |
| 供热温度下限值 | 供热季在电价或碳因子较高时，温度目标值可以被突破的下限值 |
| 供热温度目标值 | 资管承诺给租户的供热季控制标准 |
| 供热蓄热值 | 供热季在电价或碳因子较低时，要向空间蓄热，空间能达到的最高温度 |
| CO₂浓度上限值 | CO₂浓度可输入范围的上限边界 |
| CO₂浓度目标值 | 资管承诺给租户的CO₂浓度控制标准 |

---

## 5. 数据结构说明

### 5.1 后端返回数据字段

| 字段名 | 类型 | 说明 |
|-------|------|------|
| code | string | 参数唯一标识，与页面字段映射 |
| name | string | 参数中文名称，对应页面标签 |
| defaultValues | string | 默认值，范围类型为 `min,max` 格式 |
| min | number | 单值最小值（范围类型的下限边界） |
| max | number | 单值最大值（范围类型的上限边界） |
| unit | string | 单位 |
| hint | string | 提示信息，如"范围(0-99)，上限≥下限" |
| desc | string | 字段业务描述说明 |
| group | string | 分组标识 |
| scene | string | 场景标识，当前均为 `space` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值 |

### 5.2 value格式说明

- **范围类型**：`min,max` 格式，如 `"20,30"` 表示范围 20~30

---

## 6. code命名规则

| 前缀 | 含义 | 示例 |
|------|------|------|
| `space_quality_*` | 空间品质参数 | `space_quality_cooling_temp_max` |

| 中段 | 含义 | 示例 |
|------|------|------|
| `cooling` | 供冷季相关 | `space_quality_cooling_temp` |
| `hot` | 供热季相关 | `space_quality_hot_temp` |
| `temp` | 温度参数 | `space_quality_cooling_temp` |
| `co2` | CO₂浓度参数 | `space_quality_co2` |
| `max` | 上限值 | `space_quality_cooling_temp_max` |
| `min` | 下限值 | `space_quality_hot_temp_min` |
| `storage` | 蓄能值（蓄冷/蓄热） | `space_quality_cooling_storage` |

---

## 7. 全量Code清单

| code | 说明 |
|------|------|
| `space_quality_cooling_temp_max` | 供冷温度上限值 |
| `space_quality_cooling_temp` | 供冷温度目标值 |
| `space_quality_cooling_storage` | 供冷蓄冷值 |
| `space_quality_hot_temp_min` | 供热温度下限值 |
| `space_quality_hot_temp` | 供热温度目标值 |
| `space_quality_hot_storage` | 供热蓄热值 |
| `space_quality_co2_max` | CO₂浓度上限值 |
| `space_quality_co2` | CO₂浓度目标值 |

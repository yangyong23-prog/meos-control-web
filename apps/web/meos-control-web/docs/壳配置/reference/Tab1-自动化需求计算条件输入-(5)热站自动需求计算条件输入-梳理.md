# 热站自动需求计算条件输入 - 页面code映射关系梳理

> **数据来源**：mock.json（qa环境）

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 自动化需求计算条件输入 > **热站自动需求计算条件输入**」Tab页的前端展示字段与后端数据code的映射关系。

该Tab页对应 `src/views/xshellConfiguration/configRight/algorithmLogic.vue` 中的 `firstTabOn === '5'`（ACCH，热站）。页面包含 **3 个分组区域**，由 `getShellConfigQuery('alg')` 查询 `/shellConfig/query` 后按 `item.group` 分发到对应的 `xshellFormList`；有实例的分组通过 `objectId` / `objectName` 生成二级Tab。

当前 mock.json 中该Tab返回 **16 条 item、16 个唯一 code**，其中 `group_alg_hot_deta_temp_press_pump`（泵组温差/压差）在 mock.json 中为空；本文档额外补充用户提供的居然之家返回数据，该分组为 **10 条 item、10 个唯一 code**。

---

## 2. 分组总览

| # | group | 页面区域 | 前端dataKey | 实例维度 | item数 |
|---|-------|---------|-------------|---------|--------|
| 1 | `group_alg_hot_temp_system` | 出水温度设定逻辑条件 | `hotTempSystemData` | 热站（objectId区分） | 8 |
| 2 | `group_alg_hot_deta_temp_press_system` | 温差/压差设定逻辑条件 | `hotDetaTempPressSystemData` | 热站（objectId区分） | 8 |
| 3 | `group_alg_hot_deta_temp_press_pump` | 温差/压差设定逻辑条件 | `hotDetaTempPressPumpData` | 泵组（objectId区分泵组） | 10（居然之家数据） |

---

## 3. 出水温度设定逻辑条件（group_alg_hot_temp_system）

> 针对单个热站，objectId区分系统实例

**objectId对应关系：**
- `Sy9522457558183919533306184908998` → 中央供热系统（老系统）

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 出水温度默认设定值 | `alg_hot_temp_default` | ℃ | 0-99 | 40 | 1 | true | |
| 2 | 出水温度调整幅度的配置 | `alg_hot_temp_default_adjust_range` | ℃ | 0-99 | 5 | 1 | true | |
| 3 | 出水温度设定值上下限 | `alg_hot_temp_default_max_min` | ℃ | 0-99 | 30,50 | 1 | false | 范围值，上限≥下限 |
| 4 | 供水温度超出标准可容忍时长 | `alg_hot_temp_default_overrun_time` | min | 0-1440 | 空 | 0 | false | 允许为空 |
| 5 | 出水温度设定修改后保持时间 | `alg_hot_temp_default_keep_time` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 6 | 特殊空间SS下的出水温度设定修改后保持时间 | `alg_hot_temp_default_ss_temp_set_time` | min | 0-1440 | 30 | 0 | true | 5的倍数 |
| 7 | 特殊空间SS下的出水温度默认设定值 | `alg_hot_temp_default_ss_temp_set_default_value` | ℃ | 0-99 | 35 | 0 | true | |
| 8 | 特殊空间SS下的出水温度差值ΔT | `alg_hot_temp_default_ss_temp_set_diff_value` | ℃ | 0-99 | 5 | 0 | true | |

---

## 4. 温差/压差设定逻辑条件（group_alg_hot_deta_temp_press_system）

> 针对单个热站，objectId区分系统实例

**objectId对应关系：**
- `Sy9522457558183919533306184908998` → 中央供热系统（老系统）

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 供回水温差默认设定值 | `alg_hot_deta_temp_press_temp_default` | ℃ | 0-99 | 10 | 1 | true | |
| 2 | 温差调整幅度的配置 | `alg_hot_deta_temp_press_temp_adjust_range` | ℃ | 0-99 | 2 | 1 | true | |
| 3 | 供回水温差设定值的上下限 | `alg_hot_deta_temp_press_temp_max_min` | ℃ | 0-99 | 5,15 | 1 | false | 范围值，上限≥下限 |
| 4 | 供回水温差设定修改后保持时间 | `alg_hot_deta_temp_press_temp_keep_time` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 5 | 供回水压差默认设定值 | `alg_hot_deta_temp_press_press_default` | kPa | 0-999 | 60 | 1 | true | |
| 6 | 压差调整幅度的配置 | `alg_hot_deta_temp_press_press_adjust_range` | kPa | 0-999 | 10 | 0 | true | |
| 7 | 供回水压差设定值的上下限 | `alg_hot_deta_temp_press_press_max_min` | kPa | 0-999 | 40,100 | 0 | false | 范围值，上限≥下限 |
| 8 | 供回水压差设定修改后保持时间 | `alg_hot_deta_temp_press_press_keep_time` | min | 0-1440 | 15 | 0 | true | 5的倍数 |

---

## 5. 温差/压差设定逻辑条件-泵组（group_alg_hot_deta_temp_press_pump）

> 针对单个泵组，objectId区分泵组实例

该分组在 mock.json 中为空，以下为居然之家项目实际返回数据。

**objectId对应关系：**
- `Eg1101050059be96a96db6614c6cb94b61827660f15c` → GRKZZ-01

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|------|
| 1 | 供回水温差默认设定值 | `alg_hot_deta_temp_press_pump_temp_default` | ℃ | 0-99 | 10 | 1 | true | |
| 2 | 温差调整幅度的配置 | `alg_hot_deta_temp_press_pump_temp_adjust_range` | ℃ | 0-99 | 2 | 1 | true | |
| 3 | 供回水温差设定值的上下限 | `alg_hot_deta_temp_press_pump_temp_max_min` | ℃ | 0-99 | 5,15 | 1 | false | 范围值，上限≥下限 |
| 4 | 供回水温差设定修改后保持时间 | `alg_hot_deta_temp_press_pump_temp_keep_time` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 5 | 供回水压差默认设定值 | `alg_hot_deta_temp_press_pump_press_default` | kPa | 0-999 | 60 | 1 | true | |
| 6 | 压差调整幅度的配置 | `alg_hot_deta_temp_press_pump_press_adjust_range` | kPa | 0-999 | 10 | 0 | true | |
| 7 | 供回水压差设定值的上下限 | `alg_hot_deta_temp_press_pump_press_max_min` | kPa | 0-999 | 40,100 | 0 | false | 范围值，上限≥下限 |
| 8 | 供回水压差设定修改后保持时间 | `alg_hot_deta_temp_press_pump_press_keep_time` | min | 0-1440 | 15 | 0 | true | 5的倍数 |
| 9 | 供水温度下限值 | `alg_hot_deta_temp_press_pump_press_upper` | ℃ | 0-99 | 40 | 1 | false | |
| 10 | 供水温度超出标准可容忍时长 | `alg_hot_deta_temp_press_pump_press_overrun_time` | min | 0-1440 | 空 | 0 | false | 允许为空 |

---

## 6. 数据结构说明

### 6.1 后端返回数据字段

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
| scene | string | 场景标识，均为 `alg` |
| editAuth | boolean | 是否可编辑 |
| shellConfigValue | string | 壳配置值，展示时优先于value |
| objectId | string | 子系统/设备实例ID |
| objectName | string | 子系统/设备实例名称 |

### 6.2 value格式说明

- **单值**：直接存储数值，如 `"40"`
- **范围值**：`min,max` 格式，如 `"30,50"`、`"5,15"`
- **空值**：可容忍时长为空字符串，前端允许为空

### 6.3 group与页面区域对应关系

| group | 页面区域 | 实例维度 |
|-------|---------|---------|
| `group_alg_hot_temp_system` | 出水温度设定逻辑条件 | 热站系统 |
| `group_alg_hot_deta_temp_press_system` | 温差/压差设定逻辑条件 | 热站系统 |
| `group_alg_hot_deta_temp_press_pump` | 温差/压差设定逻辑条件 | 泵组 |

---

## 7. 查询与保存映射

### 7.1 查询

接口：`POST /shellConfig/query`，请求体 `{ scene: 'alg' }`。

返回结构为 `data[].groups[].items[]`，前端按 `item.group` 分发到Tab5的3个区域，再通过 `objectId` / `objectName` 生成二级Tab。

### 7.2 保存

接口：`POST /shellConfig/save`，请求体由 `updateshellConfigSave` 组装：

```json
{
  "scene": "alg",
  "groups": [
    {
      "group": "group_alg_hot_temp_system",
      "items": [
        {
          "code": "alg_hot_temp_default",
          "value": "40",
          "objectId": "Sy9522457558183919533306184908998",
          "objectName": "中央供热系统（老系统）"
        }
      ]
    }
  ]
}
```

保存时 `value` 由前端 `valueInputLeft` / `valueInputRight` 用逗号拼接；`code`、`objectId`、`objectName` 原样回传。

---

## 8. 关键文件索引

| 文件 | 作用 |
|------|------|
| `src/views/xshellConfiguration/configRight/algorithmLogic.vue` | Tab5（ACCH）模板，3个objectTemplate区块及数据分发 |
| `src/views/xshellConfiguration/configRight/composables/useAlgorithmLogicSections.ts` | objectTabs 二级Tab生成、通用分发配置 |
| `src/views/xshellConfiguration/utils/tools.ts` | formatterValue 格式化、updateshellConfigSave 保存组装 |
| `src/views/xshellConfiguration/constants/constant.js` | code特殊行为：小数精度、步进、成对输入等 |
| `src/apis/xshellConfiguration.js` | API接口：shellConfigQuery/shellConfigSave |
| `mock.json` | 后端返回的原始数据结构，`tab = 热站自动需求计算条件输入` 对应的3个group |

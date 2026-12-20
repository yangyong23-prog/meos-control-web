# 空调热源自动需求计算条件输入 - 页面code映射关系梳理

> **数据来源**：mock.json（qa环境）

## 1. 文档说明

本文档梳理「系统全局配置 > 壳范围配置 > 自动化需求计算条件输入 > **空调热源自动需求计算条件输入**」Tab页的前端展示字段与后端数据code的映射关系。

该Tab页对应 `src/views/xshellConfiguration/configRight/algorithmLogic.vue` 中的 `firstTabOn === '7'`（ACAH，空调热源）。页面包含 **7 个objectTemplate区域**，数据经 `getShellConfigQuery('alg')` 查询 `/shellConfig/query` 后按 `item.group` 分发到对应的 `xshellFormList`。

当前 mock.json 中该Tab返回 **7 个 group、183 条 item、55 个唯一 code**。其中 `group_alg_acah_secu_calc`（安全状态计算）**未返回**；mock 中出现的 `group_alg_cooling_safe_run_hot`（3个code、6条item）会被前端 `fillAcaiSectionData` 路由到 Tab8「空调冷热源自动需求计算条件输入 > 安全运行-供热模式」，不会显示在本Tab。

---

## 2. 分组总览

| # | group | 页面区域 | 前端dataKey | 实例维度 | item数 | 唯一code数 |
|---|-------|---------|-------------|---------|--------|-----------|
| 1 | `group_alg_acah_hot_set` | 供热开关设定 | `acahHotSetData` | 热站系统（4个） | 4 | 1 |
| 2 | `group_alg_acah_add` | 加机逻辑 | `acahAddData` | 热站系统（4个） | 40 | 10 |
| 3 | `group_alg_acah_sub` | 减机逻辑 | `acahSubData` | 热站系统（4个） | 48 | 12 |
| 4 | `group_alg_acah_secu_calc` | 安全状态计算 | `acahSecuCalcData` | 热站系统 | 0（mock未返回） | 0 |
| 5 | `group_alg_acah_out_temp` | 出水温度设定逻辑条件 | `centerAirHotTempSystemData` | 热站系统（4个） | 36 | 9 |
| 6 | `group_alg_acah_hot_diff` | 温差/压差设定逻辑条件 | `centerAirHotTempPressureSystemData` | 热站系统（3个） | 27 | 9 |
| 7 | `group_alg_acah_pump_diff` | 温差/压差设定逻辑条件 | `centerAirHotTempPressurePumpSystemData` | 泵组（2个） | 22 | 11 |

**说明**：mock 中该Tab还返回 `group_alg_cooling_safe_run_hot`（3个code、6条item，影院冷热源系统/冷热源全系统），但前端会将其分发到Tab8，不属于本Tab展示区。

**热站系统实例：**
- `Sy74803828241747161438301655041` → 供热全系统（锅炉+热泵）
- `Sy95224575581839195333061849066` → 供热全系统（保定儿童医院-空气源热泵+市政）
- `Sy952245755818391953330618490666` → 供热全系统（保定儿童医院-锅炉+市政）
- `Sy95224575581839195333061849089` → 供热全系统（纯市政）

**泵组实例：**
- `Eg9522457558c0fa2bf41f2848c3abd29c1de8416fbb` → LRKZZ-02
- `Eg9522457558c204db2bdb8d44d8b26645f8039f5b91` → LRKZZ-01

---

## 3. 供热开关设定（group_alg_acah_hot_set）

> 针对单个热站，objectId区分系统实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 各实例当前值 |
|-----|---------|---------|-----|------|-------|------|---------|-------------|
| 1 | 触发冻裂风险的室外低温阈值 | `alg_air_hot_temp_crack_threshold` | ℃ | -100-100 | 4 | 1 | true | 全部=4 |

---

## 4. 加机逻辑（group_alg_acah_add）

> 针对单个热站，objectId区分系统实例，共4个实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 各实例当前值 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-------------|------|
| 1 | 距离关机结束时长判断 | `alg_air_hot_end_time` | min | 0-1440 | 60 | 0 | true | 全部=60 | 5的倍数 |
| 2 | 满足加机判断条件的持续时长 | `alg_air_hot_add_time` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |
| 3 | 判断空间数量占比过低的时间间隔 | `alg_air_hot_space_low_time` | min | 0-1440 | 60 | 0 | true | 全部=60 | 5的倍数 |
| 4 | 判断加机的出水温度加权平均差值M | `alg_air_hot_temp_out` | ℃ | -10-10 | -5 | 1 | true | 全部=-5 | |
| 5 | 判断加开大机还是小机的加权平均差值M的范围 | `alg_air_hot_average_diff` | / | -10-10 | 2,1 | 1 | true | 全部=2,1 | 范围值 |
| 6 | 判断加机的负载率加权平均差值P | `alg_air_hot_average_add` | % | -100-100 | -5 | 1 | true | 全部=-5 | |
| 7 | 间歇供热总管供水温度下限及持续时间 | `alg_air_hot_temp` | ℃,min | 0-99;0-1440 | 36,30 | 1 | true | 全部=36,30 | 成对值 |
| 8 | 防冻报警总管供水温度下限及持续时间 | `alg_air_hot_temp_alarm` | ℃,min | 0-99;0-1440 | 6,15 | 1 | true | 全部=6,15 | 成对值 |
| 9 | 热源台数为0大0小持续时长 | `alg_air_hot_last_time` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |
| 10 | 加机后保持时间 | `alg_air_hot_keep_time` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |

---

## 5. 减机逻辑（group_alg_acah_sub）

> 针对单个热站，objectId区分系统实例，共4个实例

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 各实例当前值 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-------------|------|
| 1 | 未交付负载率的主机加权平均温度差值M及持续时间 | `alg_air_hot_no_load_rate` | ℃,min | 0-99;0-1440 | 4,30 | 1 | true | 全部=4,30 | 成对值 |
| 2 | 减机最低负载率判断阈值 | `alg_air_hot_low_sub` | % | 0-100 | 20 | 1 | true | 全部=20 | |
| 3 | 多热源按综合负载率减机阈值 | `alg_air_hot_mul_sub` | % | 0-100 | 65 | 1 | true | 全部=65 | |
| 4 | 多热源按综合负载率减机持续时长 | `alg_air_hot_mul_time` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |
| 5 | 加权平均温度差值M | `alg_air_hot_aver_temp` | ℃ | -10-10 | -5 | 1 | true | 全部=-5 | |
| 6 | 开启单台设备触发减机的负载率上限判断 | `alg_air_hot_sub_limit` | % | 0-100 | 45 | 1 | true | 全部=45 | |
| 7 | 满足减机判断条件的持续时长 | `alg_air_hot_sub_time` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |
| 8 | 距离关机结束时长配置 | `alg_air_hot_sub_end_time` | min | 0-1440 | 45 | 0 | true | 全部=45 | 5的倍数 |
| 9 | 综合负荷率阈值上限 | `alg_air_hot_mul_limit` | % | 0-100 | 80 | 1 | true | 全部=80 | |
| 10 | 组合负荷率阈值上限 | `alg_air_hot_com_limit` | % | 0-100 | 85 | 1 | true | 全部=85 | |
| 11 | 组合负荷率低于上限持续时长 | `alg_air_hot_com_low_time` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |
| 12 | 减机后保持时间 | `alg_air_hot_sub_duration` | min | 0-1440 | 30 | 0 | true | 全部=30 | 5的倍数 |

---

## 6. 安全状态计算（group_alg_acah_secu_calc）

当前 mock.json 未返回 `group_alg_acah_secu_calc`，该区域在页面上不渲染表单。

mock 中同Tab下的 `group_alg_cooling_safe_run_hot` 会被前端 `fillAcaiSectionData` 分发到 Tab8「空调冷热源自动需求计算条件输入 > 安全运行-供热模式」，字段为：

| code | 页面字段 | 单位 | 默认值 |
|------|---------|-----|--------|
| `alg_air_hot_in_temp` | 水地源热泵蒸发器进水温度平均值上限及持续时长 | ℃,min | 7,30 |
| `alg_air_hot_release_risk` | 水地源热泵解除风险的下限值及持续时长 | ℃,min | 9,30 |
| `alg_air_hot_outdoor_temp` | 空气源热泵工作室外温度下限 | ℃ | 10 |

---

## 7. 出水温度设定逻辑条件（group_alg_acah_out_temp）

> 针对单个热站，objectId区分系统实例。4个实例中部分字段当前值不同

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 锅炉+热泵 | 空气源热泵+市政 | 锅炉+市政 | 纯市政 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-----------|-----------------|----------|--------|------|
| 1 | 出水温度设定值上下限 | `alg_air_hot_temp_max_min` | ℃ | 0-99 | 30,50 | 0 | false | 23,50 | 99,99 | 50,99 | 10,80 | 范围值 |
| 2 | 供水温度超出标准可容忍时长 | `alg_air_hot_temp_overrun_time` | min | 0-1440 | 空 | 0 | false | 99 | 99 | 1440 | 99 | |
| 3 | 出水温度设定值的默认 | `alg_air_hot_temp_out_set` | ℃ | 0-99 | 40 | 1 | true | 40 | 40 | 40 | 40 | |
| 4 | 出水温度设定修改后保持时间 | `alg_air_hot_temp_keep_time` | min | 0-1440 | 30 | 0 | true | 30 | 30 | 30 | 30 | 5的倍数 |
| 5 | 采暖水出水温度设定调整幅度 | `alg_air_hot_temp_out_range` | ℃ | 0-99 | 2 | 1 | true | 2 | 2 | 2 | 2 | |
| 6 | 负载率加权平均偏差P及持续时间 | `alg_air_hot_dev_p` | % | -100-100;0-1440 | -15,30 | 1 | true | -15,30 | -15,30 | -15,30 | -15,30 | 成对值 |
| 7 | 特殊空间SS下的出水温度设定修改后保持时 | `alg_air_hot_temp_alter_time` | min | 0-1440 | 30 | 0 | true | 30 | 30 | 30 | 30 | 5的倍数 |
| 8 | 特殊空间SS下的出水温度默认设定值 | `alg_air_hot_temp_out_set_ss` | ℃ | 0-99 | 40 | 1 | true | 40 | 40 | 40 | 40 | |
| 9 | 特殊空间SS下的出水温度差值ΔT | `alg_air_hot_temp_out_diff` | ℃ | 0-99 | 4 | 1 | true | 4 | 4 | 4 | 4 | |

---

## 8. 温差/压差设定逻辑条件（group_alg_acah_hot_diff）

> 针对单个热站，objectId区分系统实例。当前mock返回3个实例（供热全系统（锅炉+热泵）未返回）

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | 空气源热泵+市政 | 锅炉+市政 | 纯市政 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|-----------------|----------|--------|------|
| 1 | 水泵控制模式 | `alg_air_hot_pump_control_mode` | / | / | 空 | 0 | true | 空 | waterDetaPressSet | worstTerminalDetaPressSet | 单选/枚举 |
| 2 | 供回水温差设定值的上下限 | `alg_air_hot_temp_diff_threshold` | ℃ | 0-99 | 5,15 | 0 | false | 5,15 | 5,15 | 20,99 | 范围值 |
| 3 | 供回水压差设定值的上下限 | `alg_air_hot_pres_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 40,100 | 40,100 | 10,99 | 范围值 |
| 4 | 供回水温差默认设定值 | `alg_air_hot_temp_diff` | ℃ | 0-99 | 5 | 1 | true | 5 | 5 | 5 | |
| 5 | 采暖热水供回水温差设定调整幅度 | `alg_air_hot_temp_range` | ℃ | 0-99 | 2 | 1 | true | 2 | 2 | 2 | |
| 6 | 供回水温差设定修改后保持时间 | `alg_air_hot_temp_set_duration` | min | 0-1440 | 30 | 0 | true | 30 | 30 | 30 | 5的倍数 |
| 7 | 供回水压差默认设定值 | `alg_air_hot_pre_diff` | kPa | 0-999 | 60 | 1 | true | 60 | 60 | 60 | |
| 8 | 压差调整幅度的配置 | `alg_air_hot_pre_range` | kPa | 0-999 | 10 | 1 | true | 10 | 10 | 10 | |
| 9 | 供回水压差设定修改后保持时间 | `alg_air_hot_pre_set_duration` | min | 0-1440 | 15 | 0 | true | 15 | 15 | 15 | 5的倍数 |

---

## 9. 温差/压差设定逻辑条件-泵组（group_alg_acah_pump_diff）

> 针对单个泵组，objectId区分泵组实例，共2个实例：LRKZZ-02 / LRKZZ-01

| 序号 | 页面字段 | 后端code | 单位 | 范围 | 默认值 | step | 编辑权限 | LRKZZ-02 | LRKZZ-01 | 备注 |
|-----|---------|---------|-----|------|-------|------|---------|----------|----------|------|
| 1 | 供水温度下限值 | `alg_air_hot_temp_diff_lower` | ℃ | 0-99 | 空 | 0 | false | 空 | 30 | |
| 2 | 供水温度超出标准可容忍时长 | `alg_air_hot_pump_temp_overrun_time` | min | 0-1440 | 空 | 0 | false | 空 | 30 | |
| 3 | 供回水温差设定值的上下限 | `alg_air_hot_pump_temp_diff_threshold` | ℃ | 0-99 | 5,15 | 0 | false | 5,15 | 5,15 | 范围值 |
| 4 | 供回水压差设定值的上下限 | `alg_air_hot_pump_pres_diff_threshold` | kPa | 0-999 | 40,100 | 0 | false | 40,100 | 40,100 | 范围值 |
| 5 | 泵组控制模式 | `alg_air_hot_pump_pump_control_mode` | / | / | 空 | 0 | true | 空 | 空 | 单选/枚举 |
| 6 | 供回水温差默认设定值 | `alg_air_hot_sure_temp` | ℃ | 0-99 | 5 | 1 | true | 5 | 5 | |
| 7 | 采暖热水供回水温差设定调整幅度 | `alg_air_hot_sure_range` | ℃ | 0-99 | 2 | 1 | true | 2 | 2 | |
| 8 | 供回水温差设定修改后保持时间 | `alg_air_hot_sure_duration` | min | 0-1440 | 30 | 0 | true | 30 | 30 | 5的倍数 |
| 9 | 供回水压差默认设定值 | `alg_air_hot_sure_pre` | kPa | 0-999 | 60 | 1 | true | 60 | 60 | |
| 10 | 压差调整幅度的配置 | `alg_air_hot_sure_pre_range` | kPa | 0-999 | 10 | 1 | true | 10 | 10 | |
| 11 | 供回水压差设定修改后保持时间 | `alg_air_hot_sure_pre_duration` | min | 0-1440 | 15 | 0 | true | 15 | 15 | 5的倍数 |

---

## 10. 数据结构说明

### 10.1 后端返回数据字段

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

### 10.2 value格式说明

- **单值**：直接存储数值，如 `"30"`
- **范围值**：`min,max` 格式，如 `"5,15"`、`"40,100"`
- **成对值**：`值,时长` 格式，如 `"36,30"`（温度阈值+持续时间）
- **空值**：部分字段允许为空，前端不校验

### 10.3 group与页面区域对应关系

| group | 页面区域 | 实例维度 |
|-------|---------|---------|
| `group_alg_acah_hot_set` | 供热开关设定 | 热站系统 |
| `group_alg_acah_add` | 加机逻辑 | 热站系统 |
| `group_alg_acah_sub` | 减机逻辑 | 热站系统 |
| `group_alg_acah_secu_calc` | 安全状态计算 | 热站系统 |
| `group_alg_acah_out_temp` | 出水温度设定逻辑条件 | 热站系统 |
| `group_alg_acah_hot_diff` | 温差/压差设定逻辑条件 | 热站系统 |
| `group_alg_acah_pump_diff` | 温差/压差设定逻辑条件 | 泵组 |

---

## 11. 查询与保存映射

### 11.1 查询

接口：`POST /shellConfig/query`，请求体 `{ scene: 'alg' }`。

返回结构为 `data[].groups[].items[]`，前端按 `item.group` 分发到Tab7的7个区域；有实例的分组通过 `objectId` / `objectName` 生成二级Tab。

### 11.2 保存

接口：`POST /shellConfig/save`，请求体由 `updateshellConfigSave` 组装：

```json
{
  "scene": "alg",
  "groups": [
    {
      "group": "group_alg_acah_out_temp",
      "items": [
        {
          "code": "alg_air_hot_temp_out_set",
          "value": "40",
          "objectId": "Sy74803828241747161438301655041",
          "objectName": "供热全系统（锅炉+热泵）"
        }
      ]
    }
  ]
}
```

保存时 `value` 由前端 `valueInputLeft` / `valueInputRight` 用逗号拼接；`code`、`objectId`、`objectName` 原样回传。

---

## 12. 关键文件索引

| 文件 | 作用 |
|------|------|
| `src/views/xshellConfiguration/configRight/algorithmLogic.vue` | Tab7（ACAH）模板，7个objectTemplate区块及数据分发 |
| `src/views/xshellConfiguration/configRight/composables/useAlgorithmLogicSections.ts` | objectTabs二级Tab生成；`group_alg_cooling_safe_run_hot` 分发到ACAI |
| `src/views/xshellConfiguration/utils/tools.ts` | formatterValue 格式化、updateshellConfigSave 保存组装 |
| `src/views/xshellConfiguration/constants/constant.js` | code特殊行为：小数精度、步进、成对输入等 |
| `src/apis/xshellConfiguration.js` | API接口：shellConfigQuery/shellConfigSave |
| `mock.json` | 后端返回的原始数据结构，`tab = 空调热源自动需求计算条件输入` 对应的group |

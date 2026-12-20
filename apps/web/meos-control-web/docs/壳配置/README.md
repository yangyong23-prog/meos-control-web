# 壳配置（xshellConfiguration）交接

> 「系统全局配置 > 壳范围配置」。文中代码路径均相对 `src/views/xshellConfiguration/`。

## 1. 机制（一句话）

后端 `POST /shellConfig/query` 按 `scene → groups → items` 下发参数元数据；前端按 `item.group` 分发到区块，由 `common/xshellFormList.vue` 依元数据通用渲染；保存反向组装 `{ scene, groups:[{ group, items:[{ code, value, objectId, objectName }] }] }`。

**参数有哪些、显不显示由后端定；控件长什么样、落在哪个区块由前端硬编码定。**

```
左菜单(15) → 组件(1 菜单 = 1 scene) → 一级 Tab(硬编码 v-if) → 区块 → group(分发键) → item(code)
```

- 路由 `/shellRangeConfiguration`（`src/router/routes.js:61`），入口 `index.vue`（只有 `<component :is>` 一个出口）
- 接口封装 `src/apis/xshellConfiguration.js`

## 2. 菜单与组件

| # | 菜单 | 组件（`configRight/`） | scene |
|---|------|------|-------|
| 0 | 自动化需求计算条件输入 | `algorithmLogic.vue` | `alg`（8 个 Tab，最复杂） |
| 1 | 控制逻辑条件输入 | `controlLogic.vue` | `control`（3 个 Tab） |
| 2 | 空间需求输入条件 | `spaceRequirements.vue` | `space` |
| 3 | 需求目标及控制参数前端输入 | `frontEndOfStrategyAndControlParameters.vue` | `policy`（5 个 Tab） |
| 4 | MPC 智能体配置 | `ConfigForAgentMpc.vue` | `mpc` |
| 5 | 室外天气数据源 | `weatherSource.vue` | `weather` |
| 6 | 效率指标配置 | `EfficiencyMetrics.vue` | `eff` |
| 7 | 关系图配置 | `SystemGraphSetting.vue` | `graph` |
| 8 | 末端配置 | `ViewHalfSectionSetting.vue` | `hsec` |
| 9~12 | 照明 / 通风 / 机房 / 安防 | `LightingConfig` / `VentilationConfig` / `MachineRoomConfig` / `SecurityConfig` | —（非参数页，薄壳复用 `common/CalcUpdateView.vue`） |
| 13 | 报告配置 | `ViewReportConfig.vue` | `report` |
| 14 | 云端持久化数据显示规则 | `PersistentDataRule.vue` | `persistent_data_rule` |

菜单定义 `hooks/useGlobalData.js:54-147`，菜单→组件映射 `:303-322`，id 枚举 `constants/enums.js`（新增菜单三处同改）。

## 3. 文档

| 文档 | 解决什么 |
|------|---------|
| `01-页面结构与数据流.md` | query/save 协议、分发方式、二级 Tab、校验与按钮态 |
| `02-参数映射总表.md` | 参数在哪个菜单/Tab/区块/group、由哪段代码渲染 |
| `03-渲染机制与改造指南.md` | 控件形态怎么定、加参数/加 Tab 要动哪里、常见坑 |
| `04-交接核对清单.md` | 易错点、自测、排障、代码隐患 |
| `reference/` | 某 code 的单位/范围/默认值/示例 objectId（快照，非契约） |

## 4. 上手 4 步

1. `index.vue` → `useGlobalData.js` 的 `menuList` + 组件映射：确认「菜单 = scene = 一个组件」。
2. `algorithmLogic.vue` 只看三处：`firstTabOn === '1'..'8'` 的区块划分、`switch (item.group)`（`:1481`）、`validateFieldMap`（`:1925`）。
3. `common/xshellFormList.vue` 只看 `v-if/v-else-if` 的分支顺序。
4. `utils/tools.ts` 的 `formatterValue`（`:521` 回显）与 `updateshellConfigSave`（`:537` 保存）必须成对看；再抓一次 `/shellConfig/query` 对照 `02` 的表。

## 5. 参考

- 各迭代 PRD：`plan/20260302-shellconfig-{acai,other}/`、`plan/20260401-shellconfig-whitelist/`、`plan/20260402-shellconfig-new-params-acac/`
- 契约：`POST /shellConfig/query`、`POST /shellConfig/save`（`src/apis/xshellConfiguration.js:16-33`）
- 行为真值：`constants/constant.js`（code 白名单）、`common/xshellFormList.vue`（控件分支）

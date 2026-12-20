# ENERGY_QUALITY 与 ENERGY_RESEARCH 影响范围

> 范围：`apps/web/meos-control-web/src`
> 关联文档：[接口前缀与服务对照.md](./接口前缀与服务对照.md)
> 统计口径：按 `INTERFACE_PREFIX_*` → API 函数 → 调用组件 → 路由模块逐层反查

## 一、结论概览

两个 key 只落到 3 个前端模块，且均为「展示 / 下拉选项」类数据，不参与控制指令下发。

| key | 后端服务 | 接口 | 调用组件 | 功能模块（路由） | 用户可见表现 |
| --- | --- | --- | --- | --- | --- |
| `INTERFACE_PREFIX_ENERGY_QUALITY` | 电能质量 `energy-quality-server` | `POST /quality/common/querySeason` | `views/businessCalendar/components/editModal.vue` | 营业日历（`/businessCalendar`）→ 左侧日历新建/编辑弹窗 | 「集团定义的空调季」文案（`airConditioningSeason`） |
| `INTERFACE_PREFIX_ENERGY_QUALITY` | 同上 | `POST /quality/common/queryStandard` | `views/DemandManagementHome/components/EnviornmentalGroupStandard.vue` | 需求管理（`/demand-management/:type/home`）→ 环境品质目标 → 「查看集团标准」弹窗 | 按空间类型列出温湿度、CO₂ 等标准值 |
| `INTERFACE_PREFIX_ENERGY_RESEARCH` | 能耗研究 `energy-research-server` | `POST /common/api/energy/type/project/model`<br>`POST /common/api/energy/model/item/list` | `views/xshellConfiguration/configRight/common/ModalConfigElectricSubItem.vue` | 壳配置（`/shellRangeConfiguration`）→ 报表章节「能耗分析」（`report_chapter_energy_analysis`）节点配置弹窗 | 能耗模型一级下拉 + 其子项树 |

## 二、调用链明细

### 2.1 ENERGY_QUALITY → 营业日历（空调季展示）

```
apis/calendar.ts:55  querySeason
  url = INTERFACE_PREFIX_ENERGY_QUALITY + '/quality/common/querySeason'
  └ views/businessCalendar/components/editModal.vue:815（getProjectByIdServiceFun）
      └ views/businessCalendar/LeftViewCalendar.vue:134 新建/编辑日历弹窗
```

- 依赖链：`getProjectByIdService` 取 `climateZone` → `listClimateZoneService` 取一/二级气候区 → `querySeason` 取季节区间。
- 展示逻辑：把 `seasonInfo[].calendars[]` 拼成 `${季节名} (${from}-${to})`，写入 `airConditioningSeason`，在模板 L86-91 的「集团定义的空调季」区块渲染。
- 失败表现：该区块不渲染（`airConditioningSeason` 为空字符串），日历新建/编辑与保存仍可用。

### 2.2 ENERGY_QUALITY → 需求管理「查看集团标准」

```
apis/DemandManagementHome.js:70  queryStandard
  url = INTERFACE_PREFIX_ENERGY_QUALITY + '/quality/common/queryStandard'
  └ views/DemandManagementHome/components/EnviornmentalGroupStandard.vue:113
      （与 queryZone 并行 Promise.all 请求）
      └ views/DemandManagementHome/components/EnvironmentalQuality.vue:282 lookGroupStandard
          ├ right-demand-config-ac/components/ConfigGroupItem.vue:28（查看态）
          ├ right-demand-config-ac/components/EditGlobalConfigItem.vue:25（编辑全局配置）
          └ right-demand-config-ac/components/AddEditConfigItem.vue:10（新增/编辑配置项）
```

- 使用逻辑：`resultCode === '00000'` 时把 `data` 按 `spaceType` 分组存入 `allStandard`，无 `spaceType` 的归入「全局配置」分组，默认选中第一条。
- 失败表现：「查看集团标准」弹窗列表为空；不影响环境品质目标的编辑与保存。

### 2.3 ENERGY_RESEARCH → 壳配置报表章节「能耗分析」

```
apis/xshellConfiguration.js:100  getEnergyModelsOptions     → '/common/api/energy/type/project/model'
apis/xshellConfiguration.js:107  getEnergyModelsSubOptions  → '/common/api/energy/model/item/list'
  └ views/xshellConfiguration/configRight/common/ModalConfigElectricSubItem.vue:71/81
      （useFetchAbortController 发请求）
      └ views/xshellConfiguration/configRight/TreeItem.vue:49
          （node.code === 'report_chapter_energy_analysis' 时打开弹窗）
```

- 使用逻辑：一级能耗模型列表 + 选中模型后的子项树；提交结果写入该报表章节节点的 `modalValue`（`rwdId`/`itemCode` 等）。
- 失败表现：模型下拉与子项树为空，无法勾选能耗分析统计的模型，保存后报表配置内容缺失。

## 三、影响面汇总

| 维度 | 影响 |
| --- | --- |
| 受影响模块数 | 3（营业日历、需求管理、壳配置） |
| 受影响页面 | 营业日历编辑弹窗、需求管理-环境品质目标、壳配置-报表章节配置 |
| 是否影响控制下发 | 否，三处均为读取型数据（季节区间 / 标准值 / 模型候选） |
| 是否影响保存 | 否，接口失败时仍可保存，只是候选数据为空或展示缺失 |
| 是否影响其它接口 | 否，两个 key 的引用点合计 3 个文件、4 处调用，无其它消费者 |

## 四、环境配置风险

`docs/apmCommonEnv.js` 中两段赋值后者覆盖前者（测试段生效），**测试段未配置这两个 key**：

| key | 生产段 | 测试段（生效） |
| --- | --- | --- |
| `INTERFACE_PREFIX_ENERGY_QUALITY` | `https://gw.meos.net.cn/energy-quality-server` | 缺失 |
| `INTERFACE_PREFIX_ENERGY_RESEARCH` | `https://gw.meos.net.cn/energy-research-server` | 缺失 |

若宿主 `meosEnv` 也未提供同名键，`getInterfacePrefix` 返回 `undefined`，请求被拼成 `undefined/quality/common/querySeason` 这类同源相对路径，表现为 404 + 上述三处数据为空。

修复建议：在测试段的 `window.apmCommonEnv` 中补齐两个键（边缘环境需换成对应的 `*-edge` 服务地址），或将两段赋值改为 `Object.assign(window.apmCommonEnv, {...})` 以避免覆盖丢失。

## 五、验证方法

1. 控制台读值：`window.apmCommonEnv.INTERFACE_PREFIX_ENERGY_QUALITY`、`window.apmCommonEnv.INTERFACE_PREFIX_ENERGY_RESEARCH` 应为完整绝对地址。
2. 接口探针：分别请求 `/quality/common/querySeason`、`/quality/common/queryStandard`、`/common/api/energy/type/project/model`，确认 200 且返回 `resultCode/code` 正常。
3. 页面回归：营业日历编辑弹窗看「集团定义的空调季」；需求管理环境品质点「查看集团标准」；壳配置展开报表章节「能耗分析」节点看模型下拉。
4. 引用变更后复扫：

```bash
grep -rn "INTERFACE_PREFIX_ENERGY_QUALITY\|INTERFACE_PREFIX_ENERGY_RESEARCH" \
  --include='*.js' --include='*.ts' --include='*.vue' src | grep -v "^src/config.js:"
```

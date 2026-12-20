# flowcompare — 消费侧 vs 新静态分析 对拍 harness

> 位置：`meoi-aim-rcrm-web/tests/flowcompare`（dev-only 工具，不属于产品 `src/`）。
> 对拍对象：
> - **旧口径(oracle)**：消费侧真实运行时判定 `useLineFlow.js` 的 `isShouldFlow(lineInfo, curDir, mode)`
> - **新口径(new)**：`lineFlowAutoAnalysis`(静态建 ruleGroup) + `lineFlowEvaluator`(纯求值 `evaluateLineFlow(lineInfo, mode, ctx).needFlow`)

## 目录结构

| 路径 | 说明 |
| --- | --- |
| `oracle.mjs` | 消费侧 `useLineFlow.js` 的**可测副本**（注入化后），**唯一维护副本**。其真实对照源是根应用消费侧 `src/views/System/shared/RelationChart/hooks/useLineFlow.js`。 |
| `analysis.mjs` / `evaluator.mjs` | `lineFlowAutoAnalysis.js` / `lineFlowEvaluator.js` 的可测副本（正式文件位于 `src/views/RelationChartEditor/SidebarOperation/PipelineFlowCondition/`）。除已知差异外须与正式文件逐字一致（`checkSync.mjs` 校验）。 |
| `lineFlowShared.mjs` | 口径单源模块（mjs 树），与正式 `lineFlowShared.js` 逐字一致。 |
| `checkSync.mjs` | 副本一致性校验（js↔mjs 共享模块逐字一致；analysis/evaluator 双份除 import 说明符与 js 独有 eslint 注释行外逐字一致）。 |
| `runCompare.mjs` | 对拍主脚本：同一 chartData 喂两套，跨 line×mode×自动IOT快照对比 needFlow 并报 DIFF。 |
| `runNodeValveAnalysis.mjs` | **节点阀专用**：打印各节点阀场景的静态分析结构，并执行“拓扑穿透”**断言式回归锁**（旧逻辑不支持节点阀、无法对拍，故用行为断言）。 |
| `runPackNodeRegression.mjs` | **打包节点端点身份专用**：断言式回归锁。覆盖「同打包节点的兄弟空间视为同一端点」在公共阀 / 规则2 找泵 / 节点阀链路折叠下的行为（该缺陷旧新口径同时存在，对拍无法发现，故用断言）。数据：`mock/mockChartPackNode.mjs` + `mock/mockChartPackNodeValve.mjs`（均为手工构造，不依赖真实图纸 dump）。 |
| `mock/*.mjs` | **瘦身 fixture（入库）**：由 `tools/minifyChart.mjs` 从原始全量 dump 按字段白名单生成，禁止手改。例外：手工构造的回归 mock（`mockChartI` 组合 A 探针、`mockChartJ` 规则2 方向过滤锁、`mockChartNodeValve` 节点阀场景）不经 minify 生成，见文件头注释。 |
| `mock-raw/` | **原始全量 dump（不入库，git-ignored）**：本地留档用于重新抽取/校验；历史版本亦可从 git 历史取回。 |
| `tools/minifyChart.mjs` | mock 最小化抽取器（字段白名单见文件头注释；分析逻辑新增读取字段时须扩充白名单并重跑）。 |
| `tools/verifyMinified.mjs` | 原图 vs 瘦身图语义一致性校验（静态模型 + 全量判定逐行对拍）。 |

## 运行

```bash
cd meoi-aim-rcrm-web

# 方式一：npm script（建议，含副本一致性 + 全量对拍）
npm run test:flowcompare
npm run test:flowcompare:strict   # 每轮追加 32 张整轮随机快照（seed=42，可复现）

# 方式二：直接跑
node tests/flowcompare/checkSync.mjs
node tests/flowcompare/runCompare.mjs              # A–G、K PASS / H、L 跳过（真节点阀）/ I 命中预期差异探针
node tests/flowcompare/runCompare.mjs mockChartB    # 只跑指定 mock
node tests/flowcompare/runNodeValveAnalysis.mjs     # 节点阀场景结构 + “拓扑穿透”断言回归锁
```

- `mockChartH`、`mockChartL`（真节点阀链路）旧逻辑不支持 → 整图跳过；
- `mockChartI` 是**组合 A 已知差异探针**（线携带越界工况 `2.1`：旧口径按无工况线判定、新口径 null 下恒不流），`expectedDiff=2`，命中时打印"⏭ 已知差异探针 PASS"而非 FAIL；语义确认/修复后删除 `expectedDiff` 使其转普通 PASS（`--strict` 下该探针自动跳过随机快照，避免把已知差异误报为 STRICT FAIL）。
- 各 mock 场景说明：A 空调/冷源极简打通；B 368 线多工况大图（公共阀/找泵主场景）；C/D 冷源补充；E/F/G 供热（板换-市政免泵、情况9）；H 真节点阀（跳过）；I 组合 A 探针；**J 规则2 方向过滤回归锁**（分水器 A 侧含“外流分支泵 N1 + 上游泵 N2”，锁定旧版 isToA/isFromB 语义：仅 P 开不流、仅 P2 开才流；此场景曾暴露新版规则2 缺失方向校验，修复后旧/新一致）；**K 真实图纸（56 线：冷却水/冷冻水/分工况乙二醇/机械通风，无节点阀）**；**L 真实图纸（11 线冷冻水，含 1 条合法节点型水阀链路 → 同 H 自动跳过）**。
- `tools/verifyMinified.mjs` 覆盖对象为 `mock-raw/` 生成的瘦身集 `mockChartA..L`（除 `mockChartJ`：手工构造无原始 dump）；手工 mock（J、NodeValve、PackNodeValve）不参与原图-瘦身比对。
- `mockChartPackNode` / `mockChartPackNodeValve` 为**打包节点端点身份**回归锁数据（均手工构造，不依赖真实图纸 dump：前者覆盖公共阀与规则2 找泵的双向穿透，后者覆盖“节点阀链路折叠出的逻辑线端点落在打包节点内部”），**不注册进 runCompare**（该行为修复后新旧口径必然不同，属预期改善），由 `runPackNodeRegression.mjs` 以断言方式消费（`npm run test:packnode`）。

## 节点阀“拓扑穿透”实现说明（重要）

**问题**：节点阀把原“设备—水泵”一条线拆成“设备—节点阀—水泵”两条绘图线后，找泵规则1—5 的邻接遍历会在**节点阀处中断**（对端是阀、不是泵），导致阀后的泵找不到——而按原始需求这类泵本应被识别（如规则2 的 to A / from B）。

**做法**：在链路识别之后新增一层 **虚拟拓扑**（`prepareVirtualTopology`）：
1. 每条合规节点阀链路**折叠为一条“逻辑线”** —— 端点为有效端点，链路阀门（节点阀 + 链路各绘图线的途经阀）作为该逻辑边的“途经阀”；
2. 由“未被折叠的绘图线 + 全部逻辑线”重建**虚拟邻接**（线级 `vObjRelLinesMap` + 由它派生的对象级 `vObjRelObjsMap`）；
3. 规则1—5 与公共阀查找**统一改走虚拟邻接**；原始邻接保留给“链路识别”与“情况9依赖线”。

于是链路在拓扑上等价于“内联阀”，找泵规则**无需任何节点阀特判**即可穿透；原先为此特设的旁路机制（`prepareNodeValveVirtualRelations` / `getPumpRelationOptions` / `findAdditionalPumpFlowOptions`）已删除。

**语义口径**（与原始需求一致）：
- 只认规则2 原有的方向语义 **to A / from B**（不存在 from A / to B）；
- 全局条件仍是 公共阀“共同存在”——跨路径共有的阀提为 base，对**所有方案**生效。

### 节点阀路径方案的“方案私有阀”

**问题**：链路折叠后节点阀成了逻辑线的“途经阀”，但按纯公共阀口径，只要该阀不是所有 to A 路径共有就会被丢弃 → `S = [a1] OR [b1]`，**阀关着也会显示流动**（欠约束）。PRD 要求“节点型水阀路径上的阀门只约束所属方案”，即 `S = [a1] OR ([V] AND [b1])`。

**做法**：新增两个**纯查询** helper，只在“泵找完之后”补条件，**不动任何找泵搜索逻辑**：
- `commonNodeValvesBetween(x, y)`：连接 x、y 的所有虚拟线上**共同存在**的节点阀（只认 `isNodeValveVirtualLine && topologyValid` 的逻辑线；无直连线或交集为空 → 该段不追加阀门，保守不过度约束）；
- `collectNodeValvePathValves(aId, bId, pumpIds)`：把「有效端点 A → 泵(1|2 台) → 有效端点 B」相邻两段的结果并起来，作为该方案的私有条件；
- `collectConditionSets` 产出 `flowPlans`（与 `pumpGroups` 下标对齐）；`buildModeRuleGroups` 组装时把方案私有阀插入**该方案**内，并与 base（自身阀/公共阀）**去重**。

**边界**：
- 无节点阀的图 → 无逻辑线 → 私有阀恒为空 → 输出与改动前**逐字节一致**（A–G 对拍 0 差异实测）；
- 拓扑失败（`topologyValid=false`）的链路虽留有 `nodeValveObjs`，但**不得生效**（C 场景结构断言锁定）；
- 内联 passBy 阀**不参与**本机制，仍走公共阀口径。

**回归锁**：`runNodeValveAnalysis.mjs` 的断言覆盖
`G 规则2穿透(泵在阀后)`、`H 方向过滤(to A 命中 / from A 外流过滤)`、`I 规则1共同泵(两侧都在阀后)`、`J 链式双阀穿透`；
结构断言：`G = [a1] 或 [V 且 b1]`、`C = 拓扑失败链路条件不含 V`。

## mock 最小化工作流（重要）

1. **拿到新图纸 dump** → 存 `mock-raw/mockChartX.mjs`（结构：`lineVos/passByVos/groupVos/equipmentNodeVos` + 各节点 `dataObject`）。
2. **抽取**：`node tests/flowcompare/tools/minifyChart.mjs mock-raw/mockChartX.mjs mock/mockChartX.mjs`
3. **校验语义**：`node tests/flowcompare/tools/verifyMinified.mjs mockChartX` —— 两侧线数、`flowRulesByMode` 静态模型、以及每线×每工况×每 IOT 快照的旧/新判定必须完全一致。
4. 若校验失败：通常是分析逻辑读取了新字段而白名单未覆盖 → 扩充 `tools/minifyChart.mjs` 头注释中的白名单后重跑 2–3。
5. **提交**：只提交 `mock/`（瘦身）、`tools/`、脚本；`mock-raw/` 已被 `.gitignore` 排除。原始 dump 留档方式：本地 `mock-raw/` + git 历史（旧版本里保留过全量文件）。

## 一致性红线

- 口径单源：正式 JS 树常量收敛于 `src/.../PipelineFlowCondition/lineFlowShared.js`，本目录 `.mjs` 树收敛于 `lineFlowShared.mjs`，两文件逐字一致（`checkSync` 校验）。
- 副本同步顺序：先改本目录副本 → 跑测试全绿 → 同步正式 `.js` → `node tests/flowcompare/checkSync.mjs` 确认。
- 改 `mock/` 瘦身 fixture 一律走 `tools/minifyChart.mjs` + `tools/verifyMinified.mjs`，禁止手改数据。

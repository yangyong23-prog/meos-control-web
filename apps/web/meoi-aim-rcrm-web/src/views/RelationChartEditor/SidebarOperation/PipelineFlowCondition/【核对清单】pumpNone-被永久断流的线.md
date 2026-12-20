# 【核对清单】静态分析判"无 pump → 永久断流"的线（供与后端/产品对齐领域真值）

> 场景：`lineFlowAutoAnalysis.js` 自动计算"某线某工况是否流动"。
> 判定核心：`needJuddgePumpOpen === true && pumpGroups.length === 0` → `needPumpButNone` → 该线永久不流（`flowRulesByMode` 该 mode `groups:[]`）。
>
> 本文记录通过对拍（`__flowcompare__`）探针发现的两类"被永久断流"的线。
> **均已与被基准 `src/views/System/shared/RelationChart/hooks/useLineFlow.js`（oracle clone）对拍一致（A–G mock PASS），即新旧实现行为相同，并非新实现写错。**
> 是否需要人工领域确认：这些线的"应流动语义"属于**后端/产品按真实项目语义判定**的范围，非纯前端逻辑 bug。

---

## 判定通路回顾

- `needJuddgePumpOpen`：线构造时设置，唯一赋值点 `cityHeatInfo.type === 0`（凡"非情况9"的普通线默认要查泵）；仅"市政/接驳点-换热器(板换)-市政"段在更前方被 `isCityHeatLineShipe` 前置置 `false`。
- 泵方案搜集 `collectPumpOptionsForConditions`：直接返回可用泵的 OR 组数组 `pumpGroups`。
- 上层 `pumpNone = needJuddgePumpOpen === true && pumpGroups.length === 0` → `needPumpButNone` → 断流。

## 永久断流的两类线

### 类型 (a)：示意 / 非实体锚连边（端点对象缺失，无 pump 对象）

特征：`lineInfo.fromId` 或 `.toId` 在 `idMapObj` 中**不存在对应 dataObject**（`class=undefined`、`hasObj=false`），通常是"管件锚 / 内部锚点 id"。此类线"不落地到具体启停设备"，天然没有可驱动的 pump，被断流可视为预期。

| mock | line id | 观察 |
|---|---|---|
| mockChartH | L321–L372 等多达 52 条 | `from` 缺失，`fromAnchor=T3:0/1`；`to` 为真实 `ACCCCC` 等设备 |
| mockChartB | L3071 | `from/to` 均缺失（`undefined-undefined`），带 1 调节阀 |
| mockChartF | L365 | `from/to` 均缺失，带 1 调节阀 |
| mockChartG | L421 | `from/to` 均缺失，带 1 调节阀 |

### 类型 (b)：真实协调设备对，但无"同一共享 pump"

特征：两端都是**真实注册设备**（分水器/集水器/软化水箱/换热器/ACZone…），`to` 侧甚至直接挂有多个 pump（如集水器 `objToPumps=7`），但 `findSharedPumps`/找泵规则 2–4 在这类"协调对"上找不到**同一个共享 pump**（分水器与集水器各自接不同泵/设备），故被判无泵断流。

| mock | line id | from | to | 备注 |
|---|---|---|---|---|
| mockChartB | L295 | 分水器 `ACGEDB`（水连接口16） | 集水器 `ACGECL-1` | to 侧挂 7 pump |
| mockChartB | L296 | `ACZone`(空间) | 集水器 `ACGECL-1` | to 侧挂 7 pump |
| mockChartB | L307 | 软化水箱 `ACGEET`(RX-2) | 集水器 `ACGECL-1` | to 侧挂 7 pump |
| mockChartA | L33 | `ACHCC` | `ACCCC` | |
| mockChartC | L978 | 分水器 `ACGEDB` | 集水器 `ACGECL` | |
| 供热 mockChartE | L336 等 8 条 | 集水器/换热器 | 分水器 | |

---

## 待后端/产品确认的问题（非开 issue，仅记录）

1. 类型 (b) 这些"分水器↔集水器 / ACZone↔集水器 / 软化水箱↔集水器 / 换热器↔分水器"协调线，在真实项目里**是否本就该不流动**（因无独立驱动泵、靠其它供水段泵间接证明）→ 若是，则当前断流正确。
2. 若业务认为某些协调线**应当由某侧泵驱动流动**，则是 findSharedPumps/规则对这些拓扑的**漏检（潜在增强点）**——需补找泵逻辑/规则，属于新能力演进，不属于本次收敛。
3. 类型 (a) 的示意锚连线，是否真实泳道里根本不会带出成"需 pump"的普通线（`needJuddgePumpOpen` 应尽早判 false）→ 若真实业务希望这类线直通/不参与动画，也属口径调整。

> 注：以上均为**与旧基准一致的现状**；改动任何一条都需先与业务确认，并用对拍 harness（tests/flowcompare）回归。

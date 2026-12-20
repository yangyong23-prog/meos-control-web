# WSS 全局 IoT 数据池化迁移方案

> 文档类型：技术迁移方案
> 项目：`meos-control-web`
> 编写日期：2026-09-01
> 状态：阶段 0（基线和写入边界）、阶段 1（初始化接口写池）、阶段 2（WSS 业务过滤后写池）、阶段 3（页面和组件读池）、阶段 4（移除旧局部赋值）、阶段 5（稳定性验证和收口）开发侧均已完成；真实边缘/云端环境仍需发布前现场联调
> 最后更新：2026-09-23
> 目标：WSS 更新、初始接口数据、SSE 更新统一写入 IoT 数据池，页面和组件统一从池中读取实时值

## 1. 迁移结论

本次迁移的目标是将迁移范围内“实时 IoT 值”的唯一事实来源统一为 `DockSingleton`。初始接口、WSS 和 SSE 提取 `objectId + infoCode` 后直接调用现有池入口；阶段 3 覆盖的页面和组件只从池子读取，阶段 4 已删除不再需要的旧实时值事件链路。

~~~text
初始接口 / WSS / SSE
          │
          ▼
提取 objectId、infoCode，直接写入
          │
          ▼
DockSingleton IoT 数据池
          │
          ├── 系统控制项、系统泵组和末级泵组读取
          ├── 设备详情、关联泵组、风机和水阀读取
          └── 页面广播继续走独立业务通知，不进入 IoT 池
~~~

迁移完成后，对同一个 `objectId + infoCode`：

1. 初始接口返回的值必须先写入池子，再交给页面组装结构。
2. WSS 收到的有效 IoT 更新必须写入池子，由响应式读池消费者直接感知变化。
3. SSE 更新继续写入同一个池子，不新增第二套缓存。
4. 页面和组件不能把 API 原始响应、WSS payload 或本地 `ref` 作为长期实时数据源。
5. `PAGE_BROADCAST` 等非 IoT 数据继续保留在其业务状态中，不强行写入 IoT 数据池。

## 当前实施状态

状态标记统一使用以下含义，后续每次迁移推进都要同步更新本节、阶段计划和验收清单：

- `[x]` 已完成并已落代码。
- `[~]` 部分完成、代码已接入但仍需联调，或只有部分场景完成。
- `[ ]` 待实施。
- `[—]` 不属于本次 IoT 数据池迁移范围。

| 阶段 | 当前状态 | 已完成内容 | 剩余工作 |
|---|---|---|---|
| 阶段 0：基线和写入边界 | `[x]` 已完成 | 已明确池主键、写入/读取入口和直接覆盖规则，不修改现有池实现 | 实际 WSS 写池接入归阶段 2 |
| 阶段 1：初始接口写池 | `[x]` 已完成 | 初始化实时数据接口已通过 `dataDockHandling.js` 写入全局池；设备详情、直梯详情、通风关联设备和空间安防关联设备也在展示前写池；对象 ID 映射规则已静态复核；完整响应日志已移除 | 实际环境运行时验收，页面只读池改造归阶段 3 |
| 阶段 2：WSS 业务过滤后写池 | `[x]` 已完成 | 系统级、设备级 WSS 在既有业务条件通过后由页面级常驻处理器统一写池；关闭详情抽屉后仍持续写池；过期清空复用相同过滤和写入入口 | 实际环境联调，页面只读池改造归阶段 3 |
| 阶段 3：页面和组件读池 | `[x]` 已完成 | 系统控制项、系统泵组、设备详情主体、设备参数设定及运行/技术参数、关联泵组、风机、水阀及状态展示均已按对象和信息点从池中读取 | 实际环境联调归阶段 5 |
| 阶段 4：移除旧局部赋值 | `[x]` 已完成 | 已移除系统控制项、系统泵组、设备详情、关联泵组、风机和水阀的 WSS 局部实时赋值；详情重复 WSS 订阅、`refreshEqFun/changeValue`、无消费者的 `refreshTempSet` 发送以及无发送方的 `refreshSys/release_intervention` 监听均已清理 | 实际环境回归归阶段 5 |
| 阶段 5：稳定性验证 | `[x]` 开发侧已完成 | 已完成源码驱动仿真、WSS 过滤与过期登记边界修正、SSE/HTTP 共存、重连、`functionType` 切换、页面销毁和回滚边界验证 | 发布前在真实边缘/云端环境执行现场联调清单 |

当前已经完成的代码范围是：系统运行参数、初始化信息点配置、泵组策略、末级泵组运行策略、冷却塔风机/水阀、水泵关联泵组、单设备异常列表统一经过 `dataDockHandling.js` 调用现有池入口；冷却塔关联设备的聚合告警初值也会按关联设备 ID 写池，危险事件沿用该文件已有统一入口。运行监控与 AC 运行监控的系统级、设备级 WSS 统一由页面级常驻 `socketScroll.js` 在业务过滤通过后写池，不再依赖详情抽屉是否挂载；设备消息优先使用 payload 的 `infoCodeType` 识别 custom 类型，payload 缺少类型时使用初始化池元数据识别并写入对应 custom 池，无法识别为 custom 时写入 IoT 池。只有业务过滤通过且已成功写池的 WSS 才会登记到 `iotExpireManager`，避免未接收消息到期后误清空池中的有效初值；WSS 写池数据与过期管理数据使用独立对象，过期清空继续通过同一入口写池。系统控制项、系统泵组和末级泵组控制保留接口提供的结构与控制配置，实时字段通过响应式计算从池中合并。设备详情主体、关联泵组、风机、水阀的普通 IoT、custom、关联信息点、控制点、强制控制点和状态字段均绑定对应池 getter；详情组件不再自行订阅 WSS 或修改局部实时字段，异常列表继续通过独立定时查询刷新。`INFO_EXTEND_SET` 已确认携带 `dataValue`，因此直接写入完整 payload，不增加保值逻辑。阶段 4 已删除无消费者的 `refreshTempSet` 发送、无发送方的 `refreshSys/release_intervention` 监听及 `refreshSys` 局部赋值函数。阶段 5 已通过不落测试文件的源码驱动仿真验证 WSS 过滤、唯一写池、过期清空、重连、切换、销毁、页面广播、SSE/HTTP 共存和后写覆盖行为。`PAGE_BROADCAST` 使用的 `refreshNotify` 保持不变。`responsiveDock.js` 和 `setIotData` 保持原样。

### 本轮代码变更记录

- `[x]` 明确本次迁移不修改 `src/hooks/responsiveDock.js` 和现有 `setIotData/getIotData` 行为。
- `[x]` 明确初始化、WSS、SSE 均直接调用现有池入口；同一 `objectId + infoCode` 后写覆盖前写。
- `[x]` 在 `src/hooks/dataDockHandling.js` 增加初始化接口统一请求和写池入口。
- `[x]` 运行监控概览和图表弹窗的 `querySystemRunningParam` 改为调用统一入口，兼容 `code`、`result` 两种成功响应格式。
- `[x]` 系统信息点配置初始化改为调用统一入口。
- `[x]` 泵组策略初始化改为调用统一入口，并写入实际值/设定值点位。
- `[x]` 末级泵组 `listRunningStrategy` 初始化改为调用统一入口，开关、设定值、实际值写池，控制列表从池计算实时值。
- `[x]` 风机、水阀和泵组详情初始化改为调用统一入口。
- `[x]` 单设备异常列表初始化改为先清理对应异常池，再写入当前快照。
- `[x]` 运行监控与 AC 运行监控的系统级、设备级 WSS 写池收敛到共享的 `writeWssIotDataToDock`，同一条消息最多写池一次。
- `[x]` 页面级 `socketScroll.js` 常驻处理有效设备 WSS；详情抽屉关闭后仍持续写池，抽屉内不再保留设备实时值的 WSS 局部刷新。
- `[x]` 设备级 WSS 保留 `dataStatus/invalid/type/webType` 及 `orderFailAlarm` 原有业务过滤条件。
- `[x]` WSS 写池前创建独立副本，与 `iotExpireManager` 的消息对象断开引用。
- `[x]` WSS 过期清空消息继续经过相同业务过滤和唯一写入入口。
- `[x]` 初始化嵌套数据的对象 ID 映射规则已完成静态复核。
- `[—]` 按项目要求不新增或保留本次迁移的 test 文件。
- `[x]` 已删除 `dataDockHandling.js` 中初始化响应及全池对象的完整日志。
- `[x]` `PAGE_BROADCAST` 保持独立，不写入 IoT 池。
- `[—]` 阶段 2 不新增框架级中央 WSS 订阅器，也不修改现有池实现；共享 helper 只收敛既有业务过滤和写池调用。
- `[x]` 运行监控与 AC 运行监控的系统控制项结构已剥离局部实时字段，`settingInfo` 按信息点自身 `objectId` 优先读取 `dataValue`、`dataValueName`、`dataTime`、状态、`extendSetting` 等池字段。
- `[x]` 已移除系统控制项及系统泵组在 `refreshTempSet` 中的旧局部赋值；`pumpSetArr` 的实际值和设定值从池中计算。
- `[x]` `pumpSetArr` 映射不完整时清空结构中的接口实际值/设定值，不再回退读取原始响应。
- `[x]` 设备 WSS 通过 payload 或初始化池元数据识别 custom `infoCodeType`，并使用 `setCustomInfo(objectId, data, infoCodeType, infoCode)`，与详情 `getCustomInfo` 的组合键一致。
- `[x]` 运行监控与 AC 运行监控的设备详情主体已按信息点类型从 IoT/custom 池读取，状态键按设备 ID 从 IoT 池读取。
- `[x]` 设备详情、直梯详情、通风关联设备和空间安防关联设备的初始信息点在展示前写池；`useEquipInfoSSEHandle` 收到 IoT 消息立即写池，原有局部分组更新保持。
- `[x]` `independentSetting` 主项与强制控制子项，以及 `EquipmentOperationInfo` 各层级的展示值、状态、更新时间、高亮和点击跳转判断统一读 IoT/custom 池，池中缺值不回退接口旧值。
- `[x]` 已移除设备 WSS 对 `equipmentNode.Iot/IotTwo/stateInfoCode` 的局部赋值，以及设备控制子组件的旧 `refreshEqFun` 监听。
- `[x]` 风机、水阀和关联泵组按响应结构中的关联设备 ID 绑定池 getter，相关状态展示同步读池。
- `[x]` 已移除设备详情中的重复 WSS 订阅，以及风机、水阀的 `changeValue` 局部实时赋值。
- `[x]` 页面和组件读池已覆盖阶段 3 的系统控制项、系统泵组、设备详情、关联泵组、风机和水阀范围。
- `[x]` 阶段 4 已删除普通运行监控和 AC 运行监控中无消费者的 `refreshTempSet` 发送。
- `[x]` 阶段 4 已删除两套图表弹窗中无发送方的 `refreshSys` 监听、局部赋值函数和无用导入。
- `[x]` 阶段 4 已删除两套控制主 Hook 中无发送方的 `release_intervention` 监听，保留初始化流程仍使用的刷新函数。
- `[x]` 已确认 `refreshNotify`、`SYSTEM_DATE_CHANGE`、关闭详情等剩余事件仍有实际业务收发方，不属于阶段 4 清理范围。
- `[x]` 阶段 5 已将 WSS 过期登记收敛到“业务过滤通过且成功写池”之后，无效消息和 `PAGE_BROADCAST` 不会登记为 IoT 过期记录。
- `[x]` 阶段 5 已对两套页面级 WSS 入口执行源码驱动仿真，覆盖合法/非法消息、单次写池、详情关闭边界、过期清空、页面广播和卸载清理。
- `[x]` 阶段 5 已对底层 WSS 连接执行源码驱动仿真，覆盖断线重连、`functionType` URL 切换、监听器不重复和关闭清理。
- `[x]` 阶段 5 已对现有 SSE 与 HTTP 轮询执行源码驱动仿真，覆盖同点位末值覆盖、批量 flush、销毁清理和云端无 WSS 分支。
- `[x]` 阶段 5 已确认回滚必须成套恢复阶段 2～4，不能仅删除 WSS 写池调用；当前工作区未执行破坏性实际回滚。
- `[x]` 阶段 5 未新增 test 文件，并清理两套 `socketScroll.js` 中遗留的注释调试日志。
- `[x]` 已输出 `WSS全局物联网数据池化影响范围说明.md`，整理直接/间接影响、边界、风险、回归和回滚范围。
- `[x]` 已输出 `WSS全局物联网数据池化技术实现逻辑.md`，整理初始化、WSS、SSE、过期和读池的完整实现链路。

后续每次继续迁移时，需要同时更新：本节阶段状态、对应阶段的任务勾选、静态检查清单、运行时检查清单和“最后更新”日期。`[~]` 只能用于“代码已完成但尚未联调”或“部分场景已完成”，不能替代实际完成标记。

## 2. 背景与当前问题

迁移前，项目虽然已经存在全局响应式数据池，但 WSS 仍有两条局部更新链路：

- 运行监控侧的 WSS `PARAM_SET` / `INFO_EXTEND_SET` 同时更新池和 `settingInfo/pumpSetArr` 局部结构。
- 设备详情侧通过 `dispatcher` 重复订阅 WSS，并修改 `equipmentNode`、风机和水阀局部对象。

阶段 3 完成后，上述实时值消费者均已切换为读池，详情重复 WSS 订阅已经移除；阶段 4 进一步删除了已经没有消费者的 `refreshTempSet` 页面级兼容通知。

初始接口也存在类似问题：

- 系统运行监控初始接口填充 `settingInfo`、泵组策略和控制配置。
- 设备详情初始接口填充 `equipmentNode`、风机/水阀列表、泵组信息。
- 部分初始化逻辑已经通过 `dataDockHandling.js` 写入 `DockSingleton`，但 WSS 和部分业务初始化仍未完全接入同一条写入路径。

因此同一个 IoT 点位可能出现多份状态：

~~~text
初始接口响应 ──────► 页面局部对象 A
WSS 回调 ──────────► 页面局部对象 B
SSE 回调 ──────────► DockSingleton
控制表单 ──────────► 可能读取 A / B
其他组件 ──────────► 可能读取 DockSingleton
~~~

典型风险：

- 页面首次展示值与 WSS 更新值不一致。
- 一个组件显示最新值，另一个组件仍显示初始接口值。
- WSS 断线重连、过期清理和 SSE 更新没有统一规则。
- 同一消息既触发本地赋值，又触发池更新，产生重复刷新或新旧值反复覆盖。

## 3. 迁移范围与边界

### 3.1 必须迁移到 IoT 数据池的内容

以下内容属于本次迁移范围：

- WSS `PARAM_SET` 中携带 `objectId`、`infoCode`、`dataValue` 的 IoT 实时值。
- WSS `INFO_EXTEND_SET` 中对应 IoT 点位的扩展设置值。
- WSS 过期清理产生的 IoT 值清空结果。
- 系统运行监控初始接口返回的所有实时 IoT 叶子节点。
- 设备详情初始接口返回的所有实时 IoT 叶子节点。
- 风机、水阀、泵组等关联设备接口返回的实时 IoT 叶子节点。
- 初始接口返回的异常、危险事件列表，分别写入现有池中的异常/危险事件区域。

判断标准是：返回项是否代表一个会被页面实时展示、控制、比较或刷新使用的 IoT 值。只要返回项具备明确的 `objectId + infoCode`，并带有值或扩展值，就应进入池子。

### 3.2 不直接迁移到 IoT 数据池的内容

以下内容不是 IoT 实时值，不应混入 `iotData`：

- `PAGE_BROADCAST` 页面广播内容及其未读/已读状态。
- 页面布局、3D 节点位置、树结构、标题、图标、权限等静态配置。
- 泵组策略的排序、名称、分组关系等纯结构字段。
- 仅用于组装页面的接口原始响应快照。

这类数据可以继续存在业务局部状态中，但其中若包含实时点位值，必须拆出实时部分写入池子；局部状态只保留结构和配置。

## 4. 全局池现状与目标职责

### 4.1 现有池及主要入口

全局池位于 `src/hooks/responsiveDock.js`，通过 `DockSingleton` 对外提供响应式读写能力：

| 数据类型 | 主要读取 | 主要写入 | 迁移要求 |
|---|---|---|---|
| IoT 实时值 | `getIotData(objectId, infoCode)` | `setIotData(objectId, infoCode, data)` | WSS、SSE、初始接口统一使用 |
| 扩展设置 | 阶段 3 改为按 `objectId + infoCode` 从 IoT 池读取 | `setIotData(objectId, infoCode, data)` | 阶段 2 的 `INFO_EXTEND_SET` 保存完整消息，沿用现有池覆盖/合并行为 |
| 自定义信息 | `getCustomInfo(objectId, ...keys)` | `setCustomInfo(objectId, data, ...keys)` | 仅用于明确的 custom 数据；读写必须使用相同的组合 key |
| 异常事件 | 对应异常 getter | `setAbnormalEvent` | 初始异常列表与实时异常统一 |
| 危险事件 | 对应危险 getter | `setObjectDanegerEvent` 等现有入口 | 按现有池结构统一 |

### 4.2 目标职责边界

迁移后建议固定以下职责：

- `src/hooks/dataDockHandling.js`：负责初始接口数据的识别、拆分，并直接调用现有池入口。
- `src/hooks/wssIotDataHandling.js`：负责 WSS 业务解析、过滤和唯一写池；两套运行监控继续由页面级 `socketScroll.js` 负责监听。
- `src/components/hooks/useResponsiveDockSSEHandle.js`：继续按现有方式负责 SSE 写池。
- 页面和组件：负责结构组装、展示和重绘，实时值直接通过现有 getter 读取。
- `refreshNotify` 等仍有实际消费者的业务事件继续保留；无消费者的 `refreshTempSet` 和无发送方的 `refreshSys` 已在阶段 4 删除。

本次不新增池适配层；写侧直接使用现有 setter，读侧直接使用现有 getter。

## 5. 当前 WSS 链路及初始接口映射

### 5.1 WSS 连接入口

生产运行监控使用的 WSS/WebSocket 入口有两处：

- `src/views/operationMonitoring/hooks/useGlobalSocket.js`
- `src/views/ACoperationMonitoring/hooks/useGlobalSocket.js`

两处均通过以下地址创建 `WebSocketClient`：

~~~text
INTERFACE_PREFIX_MEOS_SOCKET
  /webSocketServer/{projectId}?functionType={currentFunctionType}
~~~

连接由以下页面初始化和注册处理：

- `src/views/operationMonitoring/index.vue`
- `src/views/ACoperationMonitoring/index.vue`

底层职责：

- `src/utils/dataDispatcher/webSocketClient.ts`：连接、心跳、重连和 `onmessage` 分发。
- `src/utils/dataDispatcher/index.ts`：解析 WSS 消息并交给观察者。
- `src/utils/iotExpireManager.ts`：记录 `from: 'WS'` 的值并处理过期。

### 5.2 运行监控页：控制参数及扩展设置

| 项目 | 当前位置 | 当前行为 | 初始接口 | 迁移后行为 |
|---|---|---|---|---|
| WSS `PARAM_SET` | `operationMonitoring/hooks/socketScroll.js`、AC 等价文件 | `[x]` 指定控制参数通过既有过滤后写入对应 IoT/custom 池；不再发送旧 `refreshTempSet` payload | `queryInfoCodeConfigByObjectIds`；泵组策略使用 `listPumpGroupStrategy`、`listRunningStrategy` | 系统控制项、系统泵组和末级泵组控制均直接响应池更新 |
| WSS `INFO_EXTEND_SET` | 同上 | `[x]` 存在 `objectId + infoCode` 时直接调用 `setIotData` 保存完整消息，扩展设置展示从池读取 | `queryInfoCodeConfigByObjectIds` 及相关运行配置接口 | 系统控制项已完成，不再通过事件赋值 `settingInfo` |
| 泵组参数 | `.../controls/hooks/useSystemIotInfo.js` | `[x]` 保留 `pumpSetArr` 分组结构，`actualValue/settingValue` 按泵组对象 ID 和动态点位编码从池中计算 | `queryInfoCodeConfigByObjectIds`、`listPumpGroupStrategy` | 已完成，不读取结构中的旧实时值 |

当前明确识别出的 `PARAM_SET` 点位包括：

~~~text
coolWaterReturnTempSet
coolWaterDetaTempSet
distributorCollectorDetaPressSet
branchDetaTempSet
branchDetaPressSet
branchDetaTemp
branchDetaPress
~~~

对应的初始接口：

1. `queryInfoCodeConfigByObjectIds`，定义在 `src/apis/systemDiagram.ts`，接口为 `/running-monitor/queryInfoCodeConfigByObjectIds`。该接口返回的实时 IoT 叶子节点必须逐项写入池子。
2. `listPumpGroupStrategy`，定义在 `src/apis/systemDiagram.ts`，用于泵组策略。返回项中如果存在 `objectId + infoCode + dataValue`，必须拆出并写池；策略名称、分组和排序仍可保留在局部结构。
3. `querySystemRunningParam`，定义在 `src/apis/systemDiagram.ts`。该接口用于监控概览和图表初始化，返回结构中的实时 IoT 叶子节点必须写池。
4. `[—]` `listAccRuntimeClass` 返回自动复位/运行类别配置，属于控制元数据，保留为局部配置，不写入普通 IoT 池。

### 5.3 运行监控页：页面广播

| 项目 | 当前位置 | 初始接口 | 是否写 IoT 池 | 迁移处理 |
|---|---|---|---|---|
| `PAGE_BROADCAST` | `operationMonitoring/hooks/socketScroll.js`、AC 等价文件 | `listLatestContent`，接口为 `/pageBroadcast/listLatestContent` | 否 | 保留 `notifyData` 和 `refreshNotify`；该数据不是 IoT 点位 |

`PAGE_BROADCAST` 不属于 IoT 实时值，因此不应写入 `DockSingleton` 的 `iotData`。迁移时应将它与 IoT WSS 处理拆开。

### 5.4 设备详情页：设备参数、状态、风机和水阀

| 项目 | 当前位置 | 当前 WSS 行为 | 初始接口 | 迁移后行为 |
|---|---|---|---|---|
| 当前设备参数和状态 | `operationMonitoring/hooks/socketScroll.js`、`operationMonitoring/components/info/use-equipment.ts` 及 AC 等价文件 | `[x]` 页面级处理器在业务过滤通过后写池；详情不再订阅 WSS 或修改 `equipmentNode` 实时字段 | `getSystemRunningConditionInfo`，内部使用 `queryInfoCodeConfigByObjectIds` | 初始叶子值写池；详情组件读取池，`equipmentNode` 只保留结构 |
| 设备参数设定及运行/技术参数 | `Common/EquipDetails/controlConsole.vue`、`independentSetting`、`EquipmentOperationInfo.vue`、`components/hooks/useEquipInfoSSEHandle.js` | `[x]` 初始接口先写池；设备 IoT SSE 写池并继续原有局部分组更新；组件从池读取实时值 | `listInfoCodeConfigsByObject` 或 `listInfoCodeConfigsByObjectIdCommon` | 分组和控制配置保留接口结构；池中缺值不显示接口旧值，待真实设备联调 |
| 冷却塔风机/水阀 | 同上 | `[x]` 列表保留对象关系和展示配置，信息点及状态按风机/水阀 ID 从池读取 | `queryFanAndWaterValveByCoolingTowerId` | 初始信息点和聚合告警值写池，实时值从池读取 |
| 水泵组 | 同上 | `[x]` 关联泵组保留分组结构，递归信息点按结构中的对象 ID 从池读取 | `queryPumpGroupByWaterPump` | 初始叶子值写池，实时叶子值统一从池读取 |
| 异常列表 | 同上及 `dataDispatcher` 链路 | WSS 观察者接收过滤后的消息；过期由 `iotExpireManager` 处理 | `querySingleAbnormalEventList` | 初始列表写异常池；WSS/过期按异常池规则更新 |
| 运行模式/过期信息 | `use-utils.ts` 等 | 由 WSS 连接与过期管理协同 | `queryRunMode` | `[—]` 返回手自动控制模式和过期时间，用于订阅/控制上下文，不作为普通 IoT 点位写池 |

设备详情当前 WSS 过滤条件为：

~~~text
dataStatus === 1
invalid === 0
type === 0
webType === 'PARAM_SET'
~~~

阶段 2 已保留这些业务过滤条件，并继续排除 `infoCode === 'orderFailAlarm' && dataValue === '3'` 的无效超时值。当前处理顺序为：

~~~text
WSS payload
  └─► dataStatus / invalid / type / webType 业务过滤
       └─► orderFailAlarm 特殊过滤
            └─► 页面级常驻处理器：setIotData(objectId, infoCode, 独立副本)
                 └─► 页面和组件：getIotData(objectId, infoCode)
~~~

## 6. 初始接口数据写入池子的设计

### 6.1 初始数据的统一原则

初始接口不能只负责填充页面树。所有返回的实时 IoT 叶子节点都必须经过统一写入层：

~~~text
接口响应
  └─► 遍历响应树
       ├─► 结构/配置字段：保留给页面局部状态
       └─► IoT 叶子节点：setIotData ─► 页面通过 getIotData 读取
~~~

现有 `src/hooks/dataDockHandling.js` 已具备递归识别和写入池子的基础能力，应将它作为初始化写入的统一入口，而不是在每个页面中重复 `setIotData`。

### 6.2 需要接入初始化写池的接口

#### A. 系统运行监控初始接口

`queryInfoCodeConfigByObjectIds` 和 `querySystemRunningParam` 的返回结果通常同时包含结构信息和实时值。处理要求：

- `objectId`、`infoCode`、`dataValue`、`dataTime`、`dataValueName`、`invalid` 等实时字段写入 `DockSingleton`。
- 页面局部 `settingInfo` 只保留控制项配置、显示顺序、标题、单位和权限等结构字段。
- 页面渲染当前值、原值、状态时，通过 `getIotData` 读取。
- 如果一个配置项对应多个点位，使用明确的 `objectId + infoCode` 建立映射，不用数组下标作为实时值的唯一定位方式。

#### B. 泵组策略接口

`listPumpGroupStrategy` 和末级泵组 `listRunningStrategy` 的返回结果需要拆分：

- 带 `objectId + infoCode + dataValue` 的项：写入 IoT 池。
- 泵组关系、策略名称、控制模式的配置描述：保留在局部结构。
- `branchDetaTemp`、`branchDetaPress` 以及对应的 `*Set` 点位，统一由池值驱动 `actualValue` 和 `settingValue` 的展示。
- `listRunningStrategy` 的 `runStatus` 规范化为泵组对象下的 `enableCtrl` 初始池值，末级泵组控制列表不再长期读取接口响应中的开关、设定值和实际值。

如果接口返回嵌套数组，应复用 `dataDockHandling.js` 的递归写入能力，并在阶段 5 联调时重点核对对象 ID 映射，防止将泵组 ID、设备 ID 和 IoT 对象 ID 混淆；按项目要求不新增 test 文件。

#### C. 设备详情初始接口

以下接口返回的实时叶子节点需要进入池子：

- `getSystemRunningConditionInfo` 使用的 `queryInfoCodeConfigByObjectIds`。
- `queryFanAndWaterValveByCoolingTowerId` 返回的风机、水阀实时值。
- `queryPumpGroupByWaterPump` 返回的泵组实时值。

设备树可以继续保留 `equipmentNode.Iot`、`equipmentNode.IotTwo` 的层级和展示配置，但其中的 `dataValue` 不应再作为事实来源。初期可以保留字段结构，改为渲染时通过池值覆盖或通过 computed 生成展示模型，完成灰度后再删除局部实时字段。

#### D. 异常和危险事件初始化

- `querySingleAbnormalEventList` 返回的异常数据，写入现有异常事件池入口。
- `loadDangerEventsListWithHandling` 等初始化危险事件接口，写入现有危险事件池入口。
- 不要把异常列表序列化成普通 IoT 点位；异常、危险事件应继续使用池中对应的数据域。

### 6.3 初始化与实时消息的直接覆盖规则

本次迁移不在池内增加来源、时间戳或版本仲裁，也不修改 `setIotData` 的合并行为。初始化接口、WSS、SSE 只负责将数据转换为现有池能够接收的参数并直接写入：

~~~js
setIotData(data.objectId, data.infoCode, data)
~~~

当前规则：

1. 同一个 `objectId + infoCode`，按照现有 `setIotData` 行为直接覆盖或合并。
2. 初始化接口、WSS、SSE 不区分来源优先级，谁最后调用 `setIotData`，池中就保留谁写入后的结果。
3. 不新增 `source`、`receivedAt`、`sourcePriority` 等池字段。
4. 不新增功能开关、版本判断或写入结果统计。
5. 页面和组件不自行比较时间，只通过 `getIotData(objectId, infoCode)` 读取当前池值。
6. `0`、`false`、空字符串等合法值原样交给现有池入口处理。

## 7. WSS 写池方案

### 7.1 在现有业务处理器中直接写池

阶段 2 不新增框架级中央 WSS 处理器，也不修改 WebSocket 客户端。运行监控与 AC 运行监控继续使用各自现有的页面级 `socketScroll.js`，通过共享业务函数收敛写池，并遵循以下规则：

- 系统级消息继续按既有 `webType + infoCode` 条件过滤。
- 设备级消息在页面级常驻处理器中按既有 `dataStatus + invalid + type + webType` 条件过滤，写池不依赖详情抽屉生命周期。
- `orderFailAlarm` 的无效超时值继续由设备业务逻辑排除。
- 只有业务条件全部通过后，才直接调用现有 `setIotData`。
- 系统级和设备级消息只通过统一入口写池；阶段 4 已删除 `refreshTempSet` 兼容通知，设备详情也不再重复订阅 WSS 或调用 `refreshEqFun` 修改实时值。
- 写池 payload 使用独立副本，避免 `iotExpireManager` 清理记录对象时提前改变池中值。
- 不修改 `responsiveDock.js`、`setIotData` 或 `getIotData`，不新增来源、时间、版本和优先级判断。

阶段 2 的实际处理形式：

~~~js
if (shouldWriteWssIotData(message)) {
  setIotData(message.objectId, message.infoCode, structuredClone(message))
}
~~~

以上代码用于说明当前已经落地的顺序。系统级和设备级条件先合并判断再调用一次写池方法，避免白名单系统消息同时满足设备条件时重复写入；不满足业务条件的 WSS 消息不会写池，也不再通过旧事件向页面传递实时值。

### 7.2 `socketScroll.js` 的迁移方式

现有 `socketScroll.js` 保持三类职责：

1. 系统级、设备级 IoT WSS 业务过滤和唯一写池。
2. WSS 过期记录及过期清空后的再次写池。
3. 页面广播处理：继续处理 `PAGE_BROADCAST`，维护 `notifyData` 和 `refreshNotify`。

阶段 2 为保证页面行为不变，曾保留原 `refreshTempSet` payload 和下游局部更新。阶段 3 完成后，系统控制项和系统泵组均直接响应池更新；阶段 4 已删除无消费者的兼容通知：

~~~text
阶段 2：写池后发送 refreshTempSet，兼容旧消费者
阶段 3：消费者切换为响应式读池，不再使用通知 payload
阶段 4：删除 refreshTempSet 发送，WSS 实时值链路只保留写池
~~~

当前 `useSystemIotInfo.js` 的 `settingInfo` 和 `pumpSetArr` 均不再接收 WSS payload 后执行局部实时赋值，而是通过 `getIotData` 计算展示值。

### 7.3 设备详情 WSS 的迁移方式

当前 `use-equipment.ts` 已移除通过 `dispatcher.request` 建立的详情重复 WSS 订阅。池写入由页面级常驻处理器负责，设备主体、风机、水阀和关联泵组统一从池中读取。读侧迁移结果：

- `[x]` 设备 WSS 写池不再位于 `use-equipment.ts`，避免抽屉生命周期导致写池中断或重复写入。
- `[x]` `use-equipment.ts` 不再承担实时值的直接赋值职责。
- `refreshEqFun` 如果仍被 3D 或页面 repaint 使用，只保留“哪个对象需要重绘”的通知能力。
- `EquipmentParamsSet`、`MonitoringEquipmentControl`、`EquipmentOperationInfo`、`EquipmentInfoCodeList`、`AutoSet`、`FanAndWaterValve` 等子组件，通过池值或读值适配器读取。
- 对设备主节点、`Iot`、`IotTwo`、风机、水阀和泵组，统一按 `objectId + infoCode` 读取。

读侧迁移后不保留结构字段 fallback；初始化接口必须先完成写池，组件再通过 `getIotData` 读取，避免形成第二套实时数据源。

### 7.4 WSS 过期清理

当前页面级 WSS 处理器会将独立消息副本交给 `iotExpireManager`。记录过期后，页面级过期监听器构造清空 `dataValue`、`dataValueName` 的新对象，使其再次通过相同业务过滤并写入 `DockSingleton`；详情抽屉直接响应池中的清空结果，不再由 `DataDispatcher` 兼容派发局部刷新。

迁移后要求：

- `[x]` WSS 过期事件由页面级常驻监听器写池，不依赖设备详情订阅。
- `[x]` 过期管理对象与池写入对象不存在共享引用。
- 清理时保留 `objectId`、`infoCode` 和现有业务字段，只清理确实代表实时值的字段。
- 详情页、控制项和其他消费者都从池读取清理结果。
- WSS 重连后收到的新值可以重新填充池。

过期处理没有新增池方法，也没有修改 `DataDispatcher`、`iotExpireManager` 或 `setIotData`。阶段 2 在现有页面级 WSS 处理器中登记和监听过期记录，并在业务条件通过后调用同一个写池入口。

## 8. 页面和组件读池改造

### 8.1 读值规则

所有实时值统一从池读取：

~~~text
getIotData(objectId, infoCode)
  └─► 使用池中当前值
~~~

结构接口只保留分组、标题、单位、权限、对象关系等结构字段，不能再把其中的 `dataValue` 作为长期实时读源。禁止以下模式作为长期实现：

- 从 `globalSocket` 的回调参数直接渲染。
- 从接口原始响应对象持续读取 `dataValue`。
- 在 WSS 回调中修改 `settingInfo`、`equipmentNode.Iot` 等实时字段，并让它们成为事实来源。
- 用局部 `ref` 保存一份与池并行的实时值。
- 用数组位置、设备名称或页面索引代替 `objectId + infoCode` 定位。

### 8.2 `useSystemIotInfo.js`

该模块保留：

- 控制项列表结构。
- 当前系统/设备的筛选关系。
- 显示名称、单位、权限和控制配置。
- 泵组策略的分组和排序。

该模块迁移：

- `[x]` `settingInfo` 中的实时 `dataValue`、状态、时间和其他池字段。
- `[x]` `pumpSetArr` 中的 `actualValue`、`settingValue` 等实时展示值。
- `[x]` 移除 `INFO_EXTEND_SET` 对 `manualAutoSet`、`heatDissipationTemperatureDifference` 等实时扩展字段的直接赋值，改为读取池中完整消息。

当前已输出 `computed` 控制项和泵组展示模型：结构来源于接口响应，但实时值通过 `getIotData(objectId, infoCode)` 拼接。这样既不破坏现有页面结构，也不会在池缺值时回退读取接口结构中的旧实时值。

### 8.3 `use-equipment.ts` 与设备详情子组件

设备详情的结构加载仍由初始接口负责，但实时值需要分离：

~~~text
equipmentNode / fanList / waterValveList / pump
  ├─ 结构字段：局部状态
  └─ 实时字段：getIotData(objectId, infoCode)
~~~

当前完成情况：

- `[x]` `equipmentNode.Iot`、`IotTwo` 内普通信息点、关联信息点及嵌套控制点通过统一结构绑定函数读取池值。
- `[x]` 普通 IoT 使用 `getIotData`，custom 信息点按 `infoCodeType + infoCode` 使用 `getCustomInfo`，风险事件不混入普通信息点读取。
- `[x]` `stateInfoCode` 的状态键从 IoT 池读取，并保留 `rcRunStatus/runStatus` 的既有产品映射规则。
- `[x]` `EquipmentParamsSet` 的控制值、强制控制值、枚举名称和设备可操作状态响应池更新。
- `[x]` `MonitoringEquipmentControl` 直接消费已绑定池 getter 的设备控制项，不再监听 payload 后局部赋值。
- `[x]` `fanList`、`waterValveList`、`pump` 的实时展示值按关联对象 ID 读取池；风机和水阀状态字段也从池读取。

### 8.4 图表和刷新事件边界

- 系统控制项、系统泵组、末级泵组和设备详情通过响应式池直接更新，不再依赖 `refreshTempSet` 或 `refreshEqFun`。
- `refreshTempSet` 已无消费者，阶段 4 已删除两套页面中的发送代码。
- 图表弹窗原有 `refreshSys` 监听在全仓库没有发送方，阶段 4 已删除监听及其局部赋值函数。
- 普通数据统计和常规图表当前仍使用接口返回结构或独立统计接口，不属于本次 WSS 响应式读池范围；本次仅将其初始化查询纳入统一写池入口。
- 室内温度饼图及其空间列表沿用既有池读取逻辑，满足 WSS 写池条件时可以响应池更新。
- `refreshNotify`、`SYSTEM_DATE_CHANGE` 等仍有实际业务收发方的事件继续保留。

## 9. 分阶段实施计划

### 阶段 0：建立基线和写入边界

目标：不改变页面行为，先准备统一入口。

- [x] 盘点 `objectId + infoCode` 的标准字段和异常字段。
- [x] 明确初始化接口、WSS、SSE 的 IoT 数据统一按 `objectId + infoCode` 调用现有 `setIotData`。
- [x] 明确页面和组件统一调用现有 `getIotData` 读取当前值。
- [x] 明确后写覆盖前写，不增加来源、时间或版本仲裁。
- [x] 明确不增加 WSS 写池开关和写入观测，不修改 `responsiveDock.js`。

### 阶段 1：初始接口全部写池

目标：页面第一次打开后，池子已经具备完整的初始实时值。

- [x] 以 `dataDockHandling.js` 为统一初始化写入入口。
- [x] 设备详情、直梯详情、通风关联设备和空间安防关联设备接口在展示前调用现有 `writeDataToResponsiveDock`。
- [x] 接入 `querySystemRunningParam`，覆盖运行监控概览和图表弹窗初始化。
- [x] 接入 `queryInfoCodeConfigByObjectIds`。
- [x] 接入 `listPumpGroupStrategy` 中的实时叶子节点。
- [x] 接入末级泵组 `listRunningStrategy`，初始化开关、设定值和实际值写池。
- [x] 接入 `queryFanAndWaterValveByCoolingTowerId`。
- [x] 接入 `queryPumpGroupByWaterPump`。
- [x] 接入异常、危险事件初始化入口（单设备异常列表写异常池；危险事件沿用已有危险事件池入口）。
- [x] 过渡期保留页面局部结构；阶段 1 没有新增直接以接口实时字段作为长期事实来源的代码，现有读侧迁移归阶段 3。
- [—] `queryRunMode`、`listAccRuntimeClass` 返回控制上下文/配置元数据，不作为普通 IoT 点位写池。

验收重点：只调用初始接口、不等待 WSS 时，详情、控制项、泵组、风机和水阀的实时值均能从池中读到。

### 阶段 2：WSS 业务过滤后写池，保留旧消费者

目标：WSS 消息到达后，池中值先更新，现有页面仍能正常显示。

- [x] 运行监控与 AC 运行监控的系统级 `PARAM_SET`，仅在既有点位白名单条件通过后直接写池。
- [x] 运行监控与 AC 运行监控的系统级 `INFO_EXTEND_SET`，仅在存在 `objectId + infoCode` 时直接写池。
- [x] 已确认 `INFO_EXTEND_SET` payload 包含 `dataValue`，按完整消息直接写池，不增加旧值保留逻辑。
- [x] 运行监控与 AC 运行监控的设备级 `PARAM_SET`，仅在 `dataStatus === 1`、`invalid === 0`、`type === 0`、`webType === 'PARAM_SET'` 条件通过后写池。
- [x] 设备级 `orderFailAlarm` 且 `dataValue === '3'` 的无效超时消息不写池。
- [x] 设备级 WSS 写池提升为页面级常驻处理，关闭详情抽屉后仍继续写池。
- [x] 系统级和设备级写池调用已收敛到一个共享入口，同一消息不重复写池。
- [x] WSS 过期清空消息复用相同业务过滤和唯一写入入口，条件通过后写池。
- [x] 只有业务过滤通过且成功写池的 WSS 才登记过期，无效消息不会在到期时反向清空池值。
- [x] 写池数据与过期管理数据使用独立对象。
- [x] 阶段 2 曾确保写池先于旧 `refreshTempSet`、`refreshEqFun`；阶段 3/4 已完成消费者读池迁移并删除旧刷新链路。
- [x] `PAGE_BROADCAST` 未接入 IoT 池。
- [—] 不新增框架级中央 WSS 订阅器、不新增运行日志、不修改池实现；共享 helper 不改变既有业务过滤规则。

代码验收重点：不满足业务条件的 WSS 消息不会写池；满足条件的消息只经过统一入口写池。页面和组件统一读池属于阶段 3，旧刷新链路清理属于阶段 4，实际环境联调仍需在阶段 5 收口。

### 阶段 3：页面和组件切换为池读

目标：本次 WSS 白名单及原 WSS 消费链涉及的页面和组件不再从局部实时字段读取；不接收本次 WSS 更新的其他策略接口不在阶段 3 范围内。

- [x] `independentSetting` 主项、强制控制子项、状态和更新时间读 IoT/custom 池；池中缺值时不回退到接口实时字段。
- [x] `parameterInformation`、`technicalParameterList` 的所有展示层级通过 `EquipmentOperationInfo` 读 IoT/custom 池，池值同时决定高亮、更新时间和点击跳转。
- [x] 改造 `useSystemIotInfo.js`：系统控制项 `settingInfo` 和 `pumpSetArr` 均从池读取实时值。
- [x] 改造 `use-equipment.ts` 及设备详情主体读值逻辑；普通 IoT、custom、状态和嵌套信息点均已读池。
- [x] 改造风机、水阀、泵组及其关联状态展示。
- [x] 改造末级泵组 `useFinalPumpData.js`：`listRunningStrategy` 仅提供策略结构，开关、设定值、实际值从池读取。
- [x] 将阶段 3 范围内的 refresh 消费者切换为池读取；不再使用通知 payload 修改局部实时值。
- [x] 移除阶段 3 范围内的结构实时值读取；池缺值时不回退到接口结构中的旧值。

验收重点：手动修改局部树中的旧 `dataValue` 不会影响页面；只修改池值即可驱动所有相关展示。

### 阶段 4：移除旧的直接赋值路径

目标：只保留一个实时数据事实来源。

- [x] `socketScroll.js` 中不再存在面向实时值的页面局部赋值，实时值只写池。
- [x] 删除 `refreshEqFun/changeValue` 中对设备树、风机和水阀实时字段的直接赋值。
- [x] 移除结构实时值读取和设备详情 WSS 子模块重复订阅；异常列表保留独立定时查询，不依赖该订阅。
- [x] 清理无效旧事件：设备控制子组件的 `refreshEqFun`、两套页面无消费者的 `refreshTempSet`，以及两套图表无发送方的 `refreshSys`、两套控制主 Hook 无发送方的 `release_intervention` 均已移除。
- [x] 移除设备详情旧 `dispatcher.request` WSS 订阅，由页面级常驻处理器统一解析和写池。

设备详情继续按原方式调用 `useEquipInfoSSEHandle` 并更新局部分组；该 hook 同时写入全局池，组件展示值只读取池中数据。

### 阶段 5：稳定性验证和收口

目标：默认使用池化链路，并保留可控回滚能力。

- [x] 以当前源码执行边缘 WSS 行为仿真：业务过滤、普通/custom 路由、唯一写池、详情关闭边界、过期登记和过期清空均通过。
- [x] 以当前源码执行云端 SSE/HTTP 行为仿真：云端不创建 WSS，SSE 批量末值覆盖、卸载前 flush、HTTP 轮询和销毁均通过。
- [x] 以当前源码验证断线重连、切换 `functionType`、页面销毁和重新进入；重连及切换后保持单一消息监听，销毁后移除消息与过期监听。
- [x] 完成回滚边界验证：阶段 3/4 已删除旧消费者，若回滚 WSS 写池必须成套恢复阶段 2～4，禁止只删除当前写池调用；为保护当前工作区，本阶段不执行破坏性实际回滚。
- [x] 修正无效 WSS 误登记过期的边界问题，并清理两套页面 WSS 处理器中的注释调试日志；未新增 test 文件或临时过渡代码。

阶段 5 的开发侧任务已经完成。以上验证是直接读取并执行当前源码的本地仿真，不等同于真实后端联调；发布前仍需由具备项目数据和连接条件的环境执行 11.2、11.3 中标记为 `[~]` 的现场项，重点核对真实 payload、对象 ID 和页面最终展示。

## 10. 重点技术约束

### 10.1 写入顺序必须固定

~~~text
接收消息
  ► 校验
  ► 提取 objectId、infoCode
  ► 写 DockSingleton
  ► 响应式消费者从 DockSingleton 读取
~~~

任何绕过池、直接通过事件 payload 修改页面局部实时值的 IoT WSS 分支，都视为不合格实现。

### 10.2 统一点位主键

实时数据统一以以下组合定位：

~~~text
objectId + infoCode
~~~

不允许只用 `infoCode`、设备名称、数组索引或页面节点 ID。对于嵌套接口返回，应在调用 `setIotData` 前完成“关联设备 ID → IoT objectId”的映射。

### 10.3 保持现有直接覆盖语义

本次迁移不判断初始化接口、WSS、SSE 的新旧版本：

~~~text
任意来源写入  ─► setIotData(objectId, infoCode, data)
后续来源写入  ─► 继续调用 setIotData，按现有逻辑覆盖/合并
~~~

页面只读取池的当前结果，不在页面、迁移层或 `responsiveDock.js` 中增加时间比较和来源优先级。

### 10.4 不把结构树和实时值混为一谈

结构树可以继续保留局部响应式结构，但页面不得读取其中的 `dataValue` 作为实时值；实时字段必须直接通过池 getter 获取。

### 10.5 控制操作不做最终值的乐观写入

控制命令发送后：

- 可以更新 loading、提交中、失败等操作状态。
- 不应把请求参数直接当成设备最终值写入池。
- 设备真正生效的值由 WSS/SSE 或重新查询的初始接口写入池。
- 如果产品明确需要乐观展示，应单独建操作态，不得覆盖事实值。

## 11. 验收清单

### 11.1 静态检查

- [x] `responsiveDock.js` 和现有 `setIotData/getIotData` 保持原样。
- [x] 初始化接口直接调用现有 `setIotData`，未增加来源、时间和版本参数。
- [x] 阶段 2 范围内的系统级、设备级 WSS `PARAM_SET` 业务分支均能追踪到直接 `setIotData`。
- [x] 本次范围内初始接口的实时 IoT 叶子节点都能追踪到 `setIotData`；异常和危险列表分别追踪到对应事件池入口。
- [x] 系统级 `INFO_EXTEND_SET` 在 `objectId + infoCode` 有效时能追踪到直接 `setIotData`。
- [x] WSS 过期清理能通过设备级业务过滤链路追踪到直接 `setIotData`。
- [x] 设备 WSS 的池写入不依赖详情抽屉组件挂载状态。
- [x] WSS 池写入只有一个共享实现，详情抽屉不再重复调用 `setIotData`。
- [x] WSS 正常值、后写覆盖和过期清空已通过当前 `responsiveDock.js` 与 WSS 处理器的源码驱动响应式仿真。
- [~] 初始化嵌套数组、映射键、关联设备 ID 和信息点自身 `objectId` 已完成静态复核，实际接口数据归阶段 5 联调验证。
- [—] 按项目要求不新增或保留本次迁移的 test 文件及测试命令。
- [x] custom 池方法签名已按实现修正为 `getCustomInfo(objectId, ...keys)` 和 `setCustomInfo(objectId, data, ...keys)`。
- [x] 设备 WSS 可通过 payload 或初始化池元数据识别 custom `infoCodeType`，与初始化接口使用相同 custom 池组合键。
- [x] 初始化统一处理器不再输出完整接口响应或完整池对象。
- [x] 阶段 3 范围内已不存在 WSS 回调直接修改系统控制项、系统泵组、设备详情、关联泵组、风机和水阀实时 `dataValue` 的路径。
- [x] 系统控制项、系统泵组、末级泵组控制、设备详情、关联泵组、风机、水阀及相关状态展示均已调用对应池 getter。
- [x] 设备详情初始接口及 `useEquipInfoSSEHandle` 的 IoT 消息均写入现有池，参数设定主项和强制控制子项使用相同池 getter；池中缺值不回退接口旧值。
- [x] 运行参数、技术参数的文本、高亮、更新时间和跳转判断均读取池值；局部分组仍按原方式更新，但不作为展示的实时值来源。
- [x] `PAGE_BROADCAST` 与 IoT 池边界清晰，当前仍由页面广播状态单独管理。
- [x] 阶段 3 范围内的组件展示只读取池中实时值；`useEquipInfoSSEHandle` 原有的局部分组更新继续保留，但不作为这些组件的展示值来源。
- [x] 无效 WSS 不写池且不登记过期，不会在到期时误清空初始化/SSE 已写入的有效池值。

### 11.2 运行时检查

- [~] 阶段 1、阶段 2 已完成代码、静态检查和本地源码仿真；真实初始接口数据及 WSS payload 仍待现场验收。
- [~] 初始化值、WSS、SSE 顺序写入后由最后一次写入成为池中当前值已通过本地源码仿真，真实到达时序待现场验收。
- [~] WSS 在初始值之后覆盖同一池键已通过本地仿真；所有实际页面组件显示同一个新值待现场验收。
- [~] 页面级 WSS 处理器不依赖详情抽屉且持续写池已通过本地仿真；关闭真实详情抽屉后的展示待现场验收。
- [~] `coolWaterReturnTempSet`、`coolWaterDetaTempSet` 等系统控制参数已完成读池代码，待实际环境联动验证。
- [~] `branchDetaTemp`、`branchDetaPress` 及其设定值已覆盖系统设置和末级泵组控制的读池代码，待实际环境联动验证。
- [~] `INFO_EXTEND_SET` 扩展设置已完成读池代码，待实际环境联动验证。
- [~] 设备详情主体的状态、运行参数、基础参数、控制参数、关联泵组、风机和水阀均已完成读池代码，待实际环境验证。
- [~] 设备参数设定的初始接口、设备 SSE、主项和强制控制子项读池代码已完成，待真实设备核对 `objectId + infoCode`、推送到达和显示值。
- [~] 运行参数、技术参数及直梯/关联设备的读池代码已完成，待真实设备核对嵌套分组的对象 ID、SSE 更新及高亮/跳转状态。
- [~] WSS 过期后池值置空已通过本地源码仿真，实际过期计时和页面占位展示待现场验收。
- [~] WSS 断线重连后保持单一监听且新消息可继续写池已通过本地源码仿真，真实网络重连待现场验收。
- [~] `PAGE_BROADCAST` 分流、`refreshNotify` payload 和不进入 IoT 过期记录已通过本地源码仿真，真实广播待现场验收。
- [~] 云端 SSE 批量写池、HTTP 轮询和销毁清理已通过本地源码仿真，真实云端订阅和接口待现场验收。
- [~] 页面销毁、重新进入和 `functionType` 切换的监听注册/移除已通过本地源码仿真，实际路由切换待现场验收。

### 11.3 联调观察项

- [~] 初始化接口、WSS、SSE 后写覆盖及 `getIotData` 最终值已完成本地仿真，待真实消息观察。
- [~] 同一条 WSS 消息在两套页面各自实例内只经过一个共享处理器写池已完成本地仿真，待浏览器现场观察。
- [~] WSS 过期清理后池值不保留旧实时值已完成本地仿真，待页面现场观察。
- [~] WSS 重连后新消息继续覆盖池值已完成本地仿真，待真实网络现场观察。

## 12. 回滚方案

阶段 3 已移除旧实时值消费者，因此回滚必须以对应提交或分支为单位恢复，不能只移除写池调用：

1. 优先整体回滚阶段 3 的读侧绑定与阶段 4 已删除的局部赋值代码，使读写路径保持成套。
2. 如果同时回滚阶段 2 的 WSS 写池，必须一并恢复 `refreshTempSet`、`refreshEqFun/changeValue` 及详情 WSS 订阅，避免实时更新链路中断。
3. 初始化接口写池代码可继续保留；如果需要完全回退，应使用对应提交或分支恢复，而不是手工修改池实现。
4. 确认页面级写池与旧详情局部更新不会同时重复处理同一条消息。
5. 记录回滚时间、影响页面、WSS 连接状态和池中最后一次值，便于重新开启时判断是否存在旧值覆盖。

回滚后，`PAGE_BROADCAST`、云端 SSE 和普通接口功能应保持可用。回滚不修改 `responsiveDock.js`，提交策略和实际回滚命令需要结合发布流程确定。

## 13. 推荐实施顺序

~~~text
明确 objectId + infoCode 直接写入规则
        ▼
初始接口写池
        ▼
WSS 业务过滤后写池
        ▼
运行监控控制项读池
        ▼
设备详情读池
        ▼
风机/水阀/泵组读池
        ▼
删除旧局部赋值和重复订阅
~~~

其中“初始接口写池”必须先于“页面读池”完成。否则页面一旦切换为只读池，会出现首次加载阶段池中没有数据的问题；而“WSS 业务过滤后写池”必须先于删除旧局部赋值完成，以保证实时更新有可验证的替代链路。

## 14. 相关代码位置

| 能力 | 文件 |
|---|---|
| 全局 IoT 池 | `src/hooks/responsiveDock.js` |
| 初始化数据写池 | `src/hooks/dataDockHandling.js` |
| SSE 写池 | `src/components/hooks/useResponsiveDockSSEHandle.js` |
| 运行监控 WSS 连接 | `src/views/operationMonitoring/hooks/useGlobalSocket.js` |
| AC 运行监控 WSS 连接 | `src/views/ACoperationMonitoring/hooks/useGlobalSocket.js` |
| WSS 底层客户端 | `src/utils/dataDispatcher/webSocketClient.ts` |
| WSS 分发及过期接入 | `src/utils/dataDispatcher/index.ts` |
| WSS 过期管理 | `src/utils/iotExpireManager.ts` |
| WSS 业务过滤和唯一写池 | `src/hooks/wssIotDataHandling.js` |
| 运行监控 WSS 消息处理 | `src/views/operationMonitoring/hooks/socketScroll.js` |
| AC 运行监控 WSS 消息处理 | `src/views/ACoperationMonitoring/hooks/socketScroll.js` |
| 系统控制项读取 | `src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useSystemIotInfo.js` |
| AC 系统控制项读取 | `src/views/ACoperationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useSystemIotInfo.js` |
| 末级泵组控制读取 | `src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js`、AC 等价文件 |
| 设备详情 WSS/局部更新 | `src/views/operationMonitoring/components/info/use-equipment.ts` |
| AC 设备详情 WSS/局部更新 | `src/views/ACoperationMonitoring/components/info/use-equipment.ts` |
| 初始接口定义 | `src/apis/systemDiagram.ts`、`src/apis/strategic.ts` |

## 15. 最终验收标准

迁移完成的判断标准只有一个：同一个 IoT 点位无论来自初始接口、WSS 还是 SSE，最终都写入同一个全局池；无论被哪个页面或组件消费，都从同一个全局池读取。

最终证明场景：

~~~text
初始接口返回值 ─► pool
WSS 更新值     ─► pool
SSE 更新值     ─► pool
                       │
       ┌───────────────┼───────────────┐
       ▼               ▼               ▼
   控制项页面       设备详情        泵/风机/水阀
       └───────────────┴───────────────┘
                 全部读取同一值
~~~

只要仍存在“初始接口写局部对象、WSS 写局部对象、SSE 写池子”的并行路径，迁移就没有完成；只要 `PAGE_BROADCAST` 等非 IoT 业务被误写进 IoT 池，则说明数据边界没有划清，需要在验收中纠正。

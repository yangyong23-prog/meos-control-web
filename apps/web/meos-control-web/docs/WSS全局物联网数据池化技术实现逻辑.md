# WSS 改造数据池化技术实现逻辑

## 1. 实现目标

本次实现不创建新的状态容器，而是复用项目已有的 `DockSingleton`，把初始化接口、WSS 和 SSE 的实时数据写入同一全局响应式池。

统一原则：

```text
写侧：初始化接口 / WSS / SSE ──► DockSingleton
读侧：页面 / 组件 / 控制展示 ──► DockSingleton getter
结构：分组 / 名称 / 配置 / 关系 ──► 保留在接口结构或局部状态
```

实现后的职责边界是：

- 池负责保存最新实时值。
- 初始化接口负责提供初值和页面结构。
- WSS/SSE 负责提供增量实时值。
- 页面只组装展示模型，不再维护另一份长期实时值。
- 同一键后写覆盖前写，不新增来源仲裁。

## 2. 核心组件职责

| 组件 | 职责 | 是否修改 |
|---|---|---|
| `src/hooks/responsiveDock.js` | 全局响应式池及 IoT/custom/异常/危险事件 getter、setter | 否 |
| `src/hooks/dataDockHandling.js` | 初始化接口请求、结构识别和写池 | 是 |
| `src/hooks/wssIotDataHandling.js` | WSS 业务过滤、类型识别和唯一写池 | 新增 |
| 两套 `hooks/socketScroll.js` | 页面级 WSS 监听、广播分流、过期处理 | 是 |
| `src/components/hooks/useResponsiveDockSSEHandle.js` | 既有 SSE 批量合并和写池 | 否 |
| 两套 `useSystemIotInfo.js` | 系统控制项、系统泵组读池 | 是 |
| 两套 `useFinalPumpData.js` | 末级泵组读池 | 是 |
| 两套 `use-equipment.ts` | 设备详情和关联设备读池 | 是 |

## 3. 池中的数据模型

### 3.1 普通 IoT

逻辑主键：

```text
objectId + infoCode
```

写入：

```js
setIotData(objectId, infoCode, data);
```

读取：

```js
getIotData(objectId, infoCode);
```

典型字段：

- `objectId`
- `infoCode`
- `dataValue`
- `dataValueName`
- `dataTime`
- `dataStatus`
- `invalid`
- `unit`
- `dataSource` / `dataSources`
- `extendSetting`

### 3.2 custom 信息

逻辑主键：

```text
objectId + keys.join('_')
```

本次设备 custom 使用：

```text
objectId + infoCodeType + infoCode
```

写入：

```js
setCustomInfo(objectId, data, infoCodeType, infoCode);
```

读取：

```js
getCustomInfo(objectId, infoCodeType, infoCode);
```

读写 keys 的顺序必须完全一致，否则会落到不同池键。

### 3.3 异常和危险事件

异常事件不作为普通 `dataValue` 存储：

```text
异常事件 ──► setAbnormalEvent
危险事件 ──► setObjectDanegerEvent
危险监测状态 ──► setCustomInfo
```

这部分继续使用 `responsiveDock.js` 原有事件域。

## 4. 总体执行链

```text
                    ┌────────────────────────┐
                    │ 初始化 HTTP 接口       │
                    └───────────┬────────────┘
                                │
                                ▼
                    dataDockHandling.js
                                │
             ┌──────────────────┼──────────────────┐
             │                  │                  │
             ▼                  ▼                  ▼
       setIotData         setCustomInfo      异常/危险 setter
             │                  │                  │
             └──────────────────┼──────────────────┘
                                ▼
                         DockSingleton
                                ▲
             ┌──────────────────┼──────────────────┐
             │                  │                  │
        WSS 页面处理       既有 SSE 处理       过期清空
             │                  │                  │
             └──────────────────┼──────────────────┘
                                │
                                ▼
                    computed / 属性 getter
                                │
             ┌──────────────────┼──────────────────┐
             ▼                  ▼                  ▼
         系统控制项          末级泵组           设备详情
```

## 5. 初始化接口写池逻辑

统一入口位于 `src/hooks/dataDockHandling.js`。

### 5.1 单个信息点分类

`_writeInitialInfoCodeToDock(info, objectId)` 的逻辑为：

```text
1. targetObjectId = info.objectId || inheritedObjectId
2. 缺少 targetObjectId 或 infoCode：跳过
3. 克隆信息点，补齐 objectId
4. 未声明 infoCodeType 或属于普通 IoT：setIotData
5. 属于风险/异常类型：写异常事件池
6. 其他类型：setCustomInfo(objectId, data, infoCodeType, infoCode)
```

克隆的目的不是改变池行为，而是避免页面对原始接口结构格式化时反向修改池对象。

### 5.2 嵌套结构递归

`_writeNestedInitialIotData(data, inheritedObjectId)` 递归处理数组和对象：

```text
数组：逐项递归
对象：
  ├─ 计算当前对象 ID
  ├─ 当前节点有 infoCode 时写池
  └─ 继续递归子对象和子数组
```

对象 ID 选择规则：

1. 优先节点自己的 `objectId`。
2. 对象节点存在 `id` 且带有对象特征字段时，使用该 `id`。
3. 否则继承父级对象 ID。
4. 信息点自己带 `objectId` 时，再次优先信息点自身值。

`extendInfo` 中的公式变量属于依赖描述，不是真实信息点，因此递归时明确跳过。

### 5.3 `extraInfo` 转换

部分接口将状态返回为键值对象：

```js
extraInfo: {
    runStatus: '1',
    onlineStatus: '1'
}
```

`_writeExtraInfoToDock` 将每个标量转换为标准点位：

```js
{
    objectId,
    infoCode: 'runStatus',
    dataValue: '1'
}
```

对象型值不按普通状态点位写入，避免误把结构配置塞入 IoT 池。

### 5.4 接口包装器

| 包装器 | 原接口 | 写池处理 |
|---|---|---|
| `loadInfoCodeConfigByObjectIdsWithHandling` | `queryInfoCodeConfigByObjectIds` | 按对象映射递归写普通 IoT/custom/状态 |
| `loadSystemRunningParamWithHandling` | `querySystemRunningParam` | 使用请求参数补顶层对象 ID 后递归写池 |
| `loadPumpGroupStrategyWithHandling` | `listPumpGroupStrategy` | 写嵌套点位，并拆分泵组实际值/设定值 |
| `loadRunningStrategyWithHandling` | `listRunningStrategy` | 写末级泵组开关、实际值、设定值和时间 |
| `loadFanAndWaterValveByCoolingTowerIdWithHandling` | `queryFanAndWaterValveByCoolingTowerId` | 按风机/水阀 ID 写点位和聚合告警 |
| `loadPumpGroupByWaterPumpWithHandling` | `queryPumpGroupByWaterPump` | 按关联泵组结构递归写池 |
| `loadSingleAbnormalEventListWithHandling` | `querySingleAbnormalEventList` | 清理目标设备旧异常，再写当前快照 |

包装器返回原始响应，因此调用页面仍可以使用结构字段，不需要改接口协议。

### 5.5 泵组点位转换

泵组策略返回的实时值位于：

```text
runningPlan.branchDetaSet.settingValue
runningPlan.branchDetaSet.actualValue
```

设定点位编码来自：

```text
runningPlan.branchDetaSetType
```

转换规则：

```text
branchDetaTempSet ──► 设定值写 branchDetaTempSet
                  └─► 实际值写 branchDetaTemp

branchDetaPressSet ─► 设定值写 branchDetaPressSet
                  └─► 实际值写 branchDetaPress
```

实际点位通过移除设定编码末尾的 `Set` 得到。

### 5.6 末级泵组开关转换

`listRunningStrategy` 返回：

```text
runStatus === 'OPEN'  ──► enableCtrl.dataValue = '1'
runStatus 其他非空值 ──► enableCtrl.dataValue = '0'
runStatus 为空        ──► enableCtrl.dataValue = null
```

这使初始化开关值和后续 `enableCtrl` 实时消息使用同一个池键。

## 6. WSS 写池逻辑

### 6.1 页面级监听

普通运行监控和 AC 运行监控各自保留原有 `socketScroll.js`，但共享 `wssIotDataHandling.js` 中的业务判断。

页面级监听的意义：

- WSS 写池不依赖设备详情是否打开。
- 设备详情关闭后仍能接收最新值。
- 不再由多个详情组件重复订阅同一个 WebSocket。

### 6.2 消息处理顺序

```text
收到 WebSocket MessageEvent
        │
        ▼
JSON.parse(socketResponse.data)
        │
        ├─► PAGE_BROADCAST：只触发 refreshNotify
        │
        └─► handleIotWssData
                  │
                  ▼
           shouldWriteWssIotData
                  │
                  ▼
       writeWssIotDataToDock
                  │
          ┌───────┴────────┐
          ▼                ▼
     setIotData       setCustomInfo
          │                │
          └───────┬────────┘
                  ▼
       写池成功后 structuredClone
                  │
                  ▼
          登记 iotExpireManager
```

### 6.3 系统消息过滤

系统消息满足以下任一条件：

```text
webType === 'INFO_EXTEND_SET'
```

或：

```text
webType === 'PARAM_SET'
且 infoCode 位于系统点位白名单
```

系统白名单：

```text
coolWaterReturnTempSet
coolWaterDetaTempSet
distributorCollectorDetaPressSet
branchDetaTempSet
branchDetaPressSet
branchDetaTemp
branchDetaPress
```

### 6.4 设备消息过滤

设备消息必须满足：

```js
data.dataStatus === 1 &&
data.invalid === 0 &&
data.type === 0 &&
data.webType === 'PARAM_SET'
```

并排除：

```js
data.infoCode === 'orderFailAlarm' && data.dataValue === '3'
```

最终还要求存在：

```text
objectId + infoCode
```

### 6.5 custom 类型路由

设备消息通过以下顺序识别 custom 类型：

```text
1. payload.infoCodeType 是非 IoT、非风险类型
       └─► 使用该 infoCodeType

2. payload 未提供可用类型
       └─► 从 getIotData(objectId) 返回的对象池中查找
           相同 infoCode 且具有 custom infoCodeType 的初始化元数据

3. 仍无法识别
       └─► 按普通 IoT 写入
```

识别为 custom 后使用：

```js
setCustomInfo(objectId, clonedData, customInfoType, infoCode);
```

系统级 `INFO_EXTEND_SET` 按已确认的现有业务链写普通 IoT 池，不套用设备 custom 路由。

### 6.6 唯一写入和对象隔离

写池前再次克隆 WSS 数据：

```js
const dockData = structuredClone(data);
```

因此：

- `iotExpireManager` 持有一个对象。
- `DockSingleton` 持有另一个对象。
- 过期管理器给记录增加标志或生成清空消息时，不会提前修改池对象。

## 7. WSS 过期处理

### 7.1 登记条件

`iotExpireManager.addIot` 只接收已经通过 WSS 业务过滤且成功写入 IoT/custom 池的消息；随后仍由过期管理器检查消息是否同时具有有效 `dataIndate` 和 `dataTime`。因此，无效设备消息、`orderFailAlarm === '3'` 和 `PAGE_BROADCAST` 不会成为 IoT 过期记录，也不会在到期时误清空初始化接口或 SSE 已写入的有效池值。

过期时间：

```text
expireTime = dataTime + dataIndate 分钟
```

### 7.2 过期事件

页面级处理器监听 `expire`：

```text
expire 事件
  ├─ 仅处理 from === 'WS'
  ├─ 保留原消息 objectId/infoCode/类型和业务字段
  ├─ dataValue = undefined
  ├─ dataValueName = undefined
  └─ invalid = 0
```

生成的清空消息再次进入 `handleIotWssData`，因此：

- 使用同一业务过滤规则。
- 使用同一个 IoT/custom 路由。
- 使用同一个池写入入口。
- 页面通过原有响应式 getter 感知清空。

## 8. SSE 共存逻辑

本次没有改动 `useResponsiveDockSSEHandle.js`。

既有 SSE 仍处理：

- `IOT_DATA_CHANGE`
- `CLOUD_IOT_DATA_CHANGE`
- `INFO_CODE_CONFIG_EVENT`
- `INFO_EXTEND_SET`
- `ABNORMAL_EVENT`
- `DANGER_EVENT`
- `DANGER_EVENT_MONITORING_SITUATION`
- 其他原有业务事件

普通 IoT SSE 使用 300ms 合并窗口：

```text
objectId::infoCode ──► Map 中同键只保留最新值 ──► setIotData
```

WSS 和 SSE 不需要互相调用；二者都写 `DockSingleton`，由池完成最终汇合。

## 9. 页面读池逻辑

### 9.1 系统控制项

`useSystemIotInfo.js` 将接口返回拆成：

- `settingInfoStructure`：保留名称、组件、选项、权限等结构。
- `settingInfo`：`computed` 中按池值覆盖实时字段。

读取主键：

```js
getIotData(item.objectId || systemId.value, item.infoCode);
```

实时字段包括：

```text
dataValue
dataValueName
dataTime
dataStatus
invalid
extendSetting
```

### 9.2 系统泵组

`pumpSetArrStructure` 保留泵组和策略结构。

`pumpSetArr` 在 `computed` 中读取：

```text
getIotData(item.objectId, setInfoCode).dataValue
getIotData(item.objectId, actualInfoCode).dataValue
```

结构中的接口 `actualValue/settingValue` 被主动清空；映射不完整时也不读取接口旧值。

### 9.3 末级泵组

`listFixedTimeStrategyListStructure` 保留策略结构。

`listFixedTimeStrategyList` 在 `computed` 中读取：

```text
enableCtrl       ──► 当前开关和 runStatus
branchDeta*Set   ──► 设定值及 dataTime
branchDeta*      ──► 实际值
```

实际值是否展示继续遵循原产品逻辑：只有 `enableCtrl === '1'` 时展示设定值和实际值。

### 9.4 设备详情

`bindEquipmentInfoData(data, inheritedObjectId)` 递归处理设备详情结构。

对每个信息点，通过 `Object.defineProperty` 为实时字段建立 getter：

```text
普通 IoT ──► getIotData(objectId, infoCode)
custom    ──► getCustomInfo(objectId, infoCodeType, infoCode)
风险类型  ──► 不绑定到普通信息点池
```

绑定字段：

```text
dataValue
dataValueName
dataTime
dataStatus
invalid
extendSetting
```

递归会处理：

- `equipmentNode.Iot`
- `equipmentNode.IotTwo`
- 普通信息点下的关联信息点
- 嵌套控制点
- 风机和水阀信息点
- 关联泵组信息点

### 9.5 设备状态

`extraInfo` 生成的状态结构保留展示键，但值通过设备 ID 从 IoT 池读取。

`rcRunStatus` 为空时，继续按原产品逻辑回退读取 `runStatus`，这属于点位映射兼容，不是回退读取接口局部值。

## 10. 响应式更新原理

`DockSingleton` 内部对象池是 Vue 响应式数据。页面 `computed` 或属性 getter 在执行时调用 `getIotData/getCustomInfo`，建立对池对象字段的依赖。

```text
setIotData 修改响应式对象
        │
        ▼
computed 重新计算 / 模板重新读取属性 getter
        │
        ▼
多个组件显示同一最新值
```

页面局部结构可以重新创建，但只要使用相同对象 ID 和点位编码，就会读取同一个全局池值。

## 11. 覆盖和缺值行为

### 11.1 后写覆盖

本次不判断数据来源：

```text
初始化接口写入 A
WSS 写入 B
SSE 写入 C
```

最终池中是最后一次 setter 调用后的内容。

### 11.2 显式清空

过期消息显式包含：

```js
dataValue: undefined,
dataValueName: undefined
```

现有 `setIotData` 以该显式字段为准，从而清除旧值。

### 11.3 不回退接口快照

阶段 3 范围内，池中缺值时页面显示空值或产品定义的占位值，不再回退到初始化接口结构中的旧实时值。这样可以避免过期后旧值重新出现。

## 12. 页面生命周期

### 12.1 初始化

边缘环境下：

1. `useGlobalSocket` 创建 WebSocket 客户端。
2. `socketScroll` 在页面挂载时注册消息和过期监听。
3. 连接成功后持续接收页面范围内的 WSS。

### 12.2 `functionType` 切换

当前系统大类变化后：

- 更新 WSS URL 查询参数。
- 使用同一客户端执行重连。
- 页面级写池处理函数保持不变。

### 12.3 页面销毁

销毁时：

- 移除 WSS `message` 监听。
- 移除 `iotExpireManager` 的 `expire` 监听。
- WebSocket 客户端按原逻辑关闭。
- 运行监控页面按原逻辑清理对象池。

设备详情抽屉关闭不会移除页面级 WSS 监听。

## 13. 阶段 4 旧事件清理

阶段 4 已完成以下清理：

- 删除普通运行监控和 AC 运行监控中无消费者的 `refreshTempSet` 发送。
- 删除两套图表弹窗中无发送方的 `refreshSys` 监听。
- 删除 `refreshSys` 对图表局部实时值的直接赋值函数。
- 删除随上述代码失效的 `emitter` 和 `isArray` 导入。
- 删除两套控制主 Hook 中无发送方的 `release_intervention` 监听；其刷新函数仍由正常初始化流程调用，因此保留函数本身。

当前 WSS 实时值链路只负责通过统一处理器写池，阶段 3 范围内的页面由响应式池直接驱动，不再依赖 refresh payload。

`PAGE_BROADCAST` 继续使用 `refreshNotify`；`SYSTEM_DATE_CHANGE` 和关闭详情等事件也仍有实际业务收发方，因此不属于上述清理范围。

## 14. 已知边界

### 14.1 custom 首条 WSS

如果同时满足以下条件：

1. custom WSS 在该对象初始化元数据写池前到达。
2. payload 没有 `infoCodeType`。

当前处理器无法判断 custom 类型，会暂时按普通 IoT 写入。

解决方向二选一：

- 后端保证所有 custom WSS 携带 `infoCodeType`。
- 前端在页面级维护独立于详情初始化的常驻点位类型映射。

### 14.2 真实接口对象 ID

递归映射已完成静态检查，但接口可能包含代码样本未体现的嵌套结构。阶段 5 应重点核对：

- 系统 ID。
- 设备 ID。
- 泵组 ID。
- 关联风机/水阀 ID。
- 信息点自身 `objectId`。

### 14.3 其他策略接口

冷机、热站、冷热站等未接收本次 WSS 白名单的策略数据仍按原逻辑处理，不应在本任务中自动扩大迁移范围。

### 14.4 数据统计和图表

普通数据统计和常规图表当前仍使用接口返回结构或独立统计接口。本次只将其系统运行参数初始化查询接入统一写池包装器，展示侧没有改为响应式读池，因此不会由当前 WSS 写池直接驱动更新。

室内温度饼图及其空间列表是例外：它们沿用既有池 getter 读取空间温度和配置，相关消息满足 WSS 写池条件时可以响应池更新。

## 15. 技术验收清单

### 静态验收

- [x] `responsiveDock.js` 和 `setIotData` 未修改。
- [x] 初始化接口通过 `dataDockHandling.js` 写池。
- [x] WSS 写池只有一个共享业务实现。
- [x] WSS 写池不依赖详情抽屉。
- [x] 只有通过业务过滤并成功写池的 WSS 才登记过期。
- [x] 普通 IoT/custom/异常/危险事件使用对应池入口。
- [x] 页面结构和实时值职责已拆分。
- [x] 系统控制项、系统泵组、末级泵组和设备详情已读池。
- [x] 池缺值时不回退接口旧实时值。
- [x] 无消费者的 `refreshTempSet` 和无发送方的 `refreshSys/release_intervention` 已移除。
- [x] 剩余页面事件已确认存在实际业务收发方。
- [x] 未新增本次迁移 test 文件。

### 运行时验收

- [~] 初始化值写池、后续来源覆盖已通过本地源码仿真，真实接口数据待现场验收。
- [~] WSS 合法消息覆盖池值已通过本地源码仿真，真实 payload 待现场验收。
- [~] WSS 非法消息不写池且不登记过期已通过本地源码仿真，真实 payload 待现场验收。
- [~] 页面级处理器在设备详情关闭后仍可写池已通过本地源码仿真，真实页面展示待现场验收。
- [~] custom payload 路由已通过本地源码仿真；payload 缺类型且先于初始化到达的风险仍按 14.1 现场核对。
- [~] WSS 过期后池值清空已通过本地源码仿真，页面占位展示待现场验收。
- [~] 重连、`functionType` 切换、销毁重进不重复监听已通过本地源码仿真，真实网络和路由待现场验收。
- [~] 云端 SSE 批量末值覆盖、HTTP 轮询和销毁清理已通过本地源码仿真，真实云端环境待现场验收。
- [~] `PAGE_BROADCAST` 分流和 `refreshNotify` payload 已通过本地源码仿真，真实广播待现场验收。

阶段 5 的开发侧验证不创建 test 文件：验证脚本在命令进程内读取并执行当前源码，结束后不在仓库落盘。真实边缘/云端连接、真实接口对象 ID 和页面视觉结果仍需发布前联调。

## 16. 关键文件索引

| 文件 | 作用 |
|---|---|
| `src/hooks/responsiveDock.js` | 全局响应式池 |
| `src/hooks/dataDockHandling.js` | 初始化数据统一识别和写池 |
| `src/hooks/wssIotDataHandling.js` | WSS 过滤、custom 路由和唯一写池 |
| `src/views/operationMonitoring/hooks/socketScroll.js` | 普通运行监控 WSS 页面级入口 |
| `src/views/ACoperationMonitoring/hooks/socketScroll.js` | AC 运行监控 WSS 页面级入口 |
| `src/components/hooks/useResponsiveDockSSEHandle.js` | 既有 SSE 写池入口 |
| `src/views/operationMonitoring/use-utils.ts` | 普通运行监控初始化工具调用 |
| `src/views/ACoperationMonitoring/use-utils.ts` | AC 运行监控初始化工具调用 |
| 两套 `controls/hooks/useSystemIotInfo.js` | 系统控制项和系统泵组读池 |
| 两套 `controls/hooks/useFinalPumpData.js` | 末级泵组读池 |
| 两套 `components/info/use-equipment.ts` | 设备详情和关联设备读池 |

## 17. 一句话实现总结

```text
初始化接口负责把初值写入池，WSS/SSE 负责把增量写入同一池，页面只保留结构并从池读取最新实时值；过期清空也作为同一条写池链路处理。
```

# listObject 未传 withColumns：受影响的前端接口清单

`DtpRwdClient.listObject`（`POST /rwd/instance/object/query`）在全仓库约 155 处调用中有约 47 处未传 `withColumns`。未传时 BDTP 只返回默认列（`id` / `localId` / `localName` / `classCode` / `objType` 等），扩展列（如 `monitoringSurveillanceStatus`、业务信息点列）缺失。

全部十二阶段的前端消费字段、通道与内部链路备查及补传建议见[全十二阶段接口与通道 withColumns 第一层字段建议与消费清单](rwd-withcolumns-stage-1-2-field-recommendations.md)。

按接口浏览功能模块和传参详情，可打开 [HTML 接口文档](rwd-withcolumns-stage-1-2-field-recommendations.html)。

详细文档包含42个 HTTP 接口、3个 SSE 通道和4个内部链路备查条目。未找到调用或映射证据的条目标明待确认。

字段建议已按用户确认限定到主对象第一层；floors、spaces、relInfoCodeGroupConfigs 等内部消费只作参考，不由此 withColumns 递归筛选。

本文档按功能域列出这些调用点最终影响的前端接口。影响程度说明：

- **高**：接口返回体直接包含对象扩展字段，缺列会导致前端字段为空。
- **中**：对象数据用于构建列表/树展示，部分场景可能缺列。
- **低**：对象数据只用于 id 映射或默认列（`id` / `localName` 等），已验证无实际影响。

## 一、通用对象/空间查询

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /instance/listObject` | 查询对象 | 双端 | 高 |
| `POST /weakPower/treeEquipments` | 查询设备树 | 双端 | 中 |
| `POST /commonSpace/listSensorByServiceSpace` | 查询服务空间的传感器信息（设备服务空间关系） | 双端 | 中 |
| `POST /commonSpace/listEquipmentServiceSpaceByEquipmentId` | 设备服务空间 | 双端 | 中 |
| `POST /commonSpace/listObjectServiceSpaceByObjectId` | 查询某对象所服务的空间树 | 双端 | 中 |
| `POST /airTerminal/listPipelineByFloor` | 查询-楼层下管道列表 | 双端 | 中 |
| `POST /system/querySystemListData` | 查询系统列表数据 | 双端 | 中 |

> 说明：以上多数经由 `BaseObjectQueryParam.filterByRelationFrom/filterByRelationTo`（关系过滤通用工具）触达，运行分析报告、运行监控中所有带关系过滤的设备/空间/系统列表查询同样受影响。

## 二、运行监控 / 驾驶舱

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /dashboard/batchQueryPeriodData` | 批量查询分精度数据 | 双端 | 中 |
| `POST /dashboard/getChillerLoad` | 查询冷机运行信息 | 双端 | 中 |
| `POST /dashboard/getChillingTemp` | 查询冷却侧温度分析信息 | 双端 | 中 |
| `POST /dashboard/getFreezingTempDiff` | 查询冷冻侧供回水温差信息 | 双端 | 中 |
| `POST /dashboard/getFreezingTemp` | 查询冷冻侧供水温度信息 | 双端 | 中 |
| `POST /dashboard/getFreezingSecondary` | 查询冷冻二次侧信息 | 双端 | 中 |
| `POST /running-monitor/queryObjectGroupInfoBySystemId` | 查询-3D模型下单空间下的所有设备 | 双端 | 中 |
| `POST /running-monitor/queryEquipOrSpaceHoverInfo` | 查询-hover信息点数据 | 双端 | 高 |
| `POST /running-monitor/queryInfoCodeConfigByObjectIds` / `queryInfoCodeConfigByOneObjectId` / `queryInfoCodeConfigByObjectId` / `batchQueryInfoCodeConfig` | 设备的信息点配置信息 | 双端 | 需评估（动态来源） |

> 说明：dashboard 6 个接口共用 `DashBoardServiceImpl.batchQueryPeriodData`；`queryInfoCodeConfig*` 系列的 queryParam 由数据库模板配置驱动（`InfoCodeTemplateTypeModel` / `IotInfoCodeHandlerAnalyzeStrategy`），是否缺列取决于模板配置。

## 三、系统图

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `GET /system/graph/instance/{id}` | 系统图实例查询(id) | 双端 | 高 |
| `GET /system/graph/model/{id}` | 查询联动模型数据 | 双端 | 高 |
| `GET /systemGraphEditor/listSystemTemplate` | 获取系统模板列表 | 双端 | 中 |
| `POST /systemGraphEditor/listInfoCode` | 图中设备已绑定的信息点全集 | 双端 | 中 |

> 说明：系统图实例链上有 6 处未传（`ConsumptionSystemGraphService` 4 处 + `SystemGraphServiceImpl` 2 处），节点/分组数据直接来自 `listObject` 返回值。

## 四、策略干预

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /strategyIntervention/chillerStrategy/listRunningStrategy` | 查询冷机运行策略 | 双端 | 中 |
| `POST /strategyIntervention/lastFreezePumpGroup/listRunningStrategy` | [末级冷冻泵组] 查询运行策略 | 双端 | 中 |
| `POST /hotColdStationStrategyIntervention/listRunningStrategy` | 查询实时需求运行计划 | 双端 | 中 |
| `POST /strategyIntervention/chillerStrategy/queryByParam` | 查询冷机固定时间策略（算法使用） | SaaS | 中 |
| `GET /autoMatic/dataAutomatic` | 根据系统、末级泵组去 redis 库里面删除自动模式 | 边缘端 | 中 |

## 五、异常事件 / 风险事件

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /abnormalEvent/getAbnormalDataListDivideSystem` | 查询-按系统划分异常事件 | 双端 | 高 |
| `POST /meoi-aim-server/queryRiskEventList` | iot数据信息（风险事件） | SaaS | 高 |

> 说明：`RiskEventService.getExceptionEventEquipAndIot` 的返回 DTO 直接包装 `listObject` 对象数据返回前端，同时供 hover 接口（`queryEquipOrSpaceHoverInfo`）使用。

## 六、壳配置

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /shellConfig/query` | 查询壳范围配置 | 双端 | 低（泵组只取 id/localId/localName，已验证） |
| `POST /shellConfig/queryByInfoCode` | 根据信息点编码查询壳配置 | 双端 | 低 |
| `POST /shellConfig/batchQueryConfigByObjectId` | 批量查询数据 | 双端 | 低 |

## 七、外部统计

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /external/systemStatistics/substationAndDistributionStatistics` | 变配电系统数据统计 | 双端 | 低（统计值实际来自 IoT 缓存，对象只取 id 映射，已验证） |
| `POST /external/systemStatistics/waterSupplyDrainageStatistics` | 给排水数据统计 | 双端 | 低 |

## 八、照明

| 接口 | 功能 | 端 | 影响程度 |
| --- | --- | --- | --- |
| `POST /lighting/getIllumInfo` | 侧边栏-照度监测数据 | 双端 | 高 |
| `POST /lighting/setOperatingParameters` | 设置-手自动状态 | 边缘端 | 中 |

## 九、边缘端专属

| 接口 | 功能 | 影响程度 |
| --- | --- | --- |
| `POST /client-server/listEquipmentDetails` | 查询设备详情列表 | 中 |
| `POST /client-server/querySystemRelationObjects` | 获取系统下的设备、管网、竖井、空间 | 中 |
| `POST /client-server/queryRelationObjectsAndSpace` | 查询-项目下设备以及空调机房空间 | 中 |

## 十、SaaS 专属

| 接口 | 功能 | 影响程度 |
| --- | --- | --- |
| `POST /running-standard/previewProjectBusinessTime` | 查询-某日营业时间的配置情况 | 中 |
| `POST /runAnalysis/listInfoCode` | 信息点查询 | 中 |

## 十一、非 HTTP 通道（前端同样可见）

| 通道 | 功能 | 影响程度 |
| --- | --- | --- |
| SSE 照明推送（`IllumInfo` / `IllumInfoEdge`） | 侧边栏照度监测数据推送 | 高 |
| SSE 异常数据推送（`AbnormalDataListDivideSystem`） | 异常数据按系统划分推送 | 高 |
| SSE iot 业务数据推送（`CloudIotDataEvent` / `EquipmentBusiness`） | 设备 iot 数据推送 | 需评估（动态来源） |

## 十二、不受前端直接感知的内部链路（仅备查）

| 链路 | 说明 |
| --- | --- |
| 需求管理-空调自定义配置查询（`DemandConfigGateway` 聚合链） | `DemandConfigAirconditioningCustomServiceImpl` 2 处未传，配置默认值转换受影响 |
| 定时任务 `ObjectInfoCodeGroupTask` | 走 `queryRiskEventList` 链，影响缓存数据 |
| 云边内部服务（`CommonServerEdge/Cloud`、`ControlConsoleStrategyServerEdge/Cloud`） | 被 `meos-control-server`（边缘/SaaS）消费，间接支撑上文策略/风险事件接口 |
| `ClientServerHandler.buildInteractiveConfig/queryRelation` | 死代码（调用点 412 行已注释），不影响任何接口 |

## 附：来源与排查方法

- 完整调用点分析（47 处未传清单、调用链、withColumns 提升机制、易误判的间接传参点）见排查记录；本文档只保留接口影响结论。
- 静态扫描需覆盖 8 种 `withColumns` 变体设置方法；嵌套调用的参数提取需做括号平衡；辅助方法内部设置（`addBaseColumns()` / `baseRelationQuery()` / `getQueryParam()` / `toDtpRwdObjectQueryParam()`）和跨行链式 setter 需人工抽查确认，避免误判（这些点实际已传，不在本清单内）。

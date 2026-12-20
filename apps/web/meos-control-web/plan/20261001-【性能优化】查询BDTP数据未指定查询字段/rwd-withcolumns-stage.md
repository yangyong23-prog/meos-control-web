# 全十二阶段接口与通道 withColumns 第一层字段建议与消费清单

整理日期：2026-10-12。范围按用户确认限定为主对象第一层字段。

[打开 HTML 接口文档](rwd-withcolumns-stage-1-2-field-recommendations.html) · [接口影响清单](rwd-list-object-withcolumns.md)

共 49 个条目：42 个 HTTP 接口、3 个 SSE 通道、4 个内部链路备查。阶段条目数分别为 7、12、4、5、2、3、2、2、3、2、3、4；SSE 和内部链路不计为 HTTP 接口。HTML 和本文使用相同的模块、传参、消费证据与字段建议。

## withColumns 第一层边界

### withColumns 作用范围

withColumns 只控制当前查询主对象记录的第一层字段。示例中的第一层是 data[i] 内的 id、localName、classCode、objType 等字段，不是 HTTP 外壳的 code/count/data。

第一层字段的值可以是数组或对象，例如 relObjIds、bimLocation、outline；选择字段整体不等于递归选择内部属性。是否推荐该字段仍须有当前消费或已确认一级作用对象的依据。

floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的字段只保留消费参考，不根据这些子字段制定关联空间列集、树各层列集、模板子字段扩展或多对象并集。容器和嵌套内容按原接口逻辑返回，本次不裁剪其内容。

截图中的 dynamicname/relObjIds 是一级属性，但仅在响应出现不等于每个接口都消费它们，不能因此通用追加到所有字段列表。

### 实施原则

- 第一层明确消费、嵌套消费和一级映射待确认分别展示。没有主对象一级证据时不生成可复制数组。
- 返回 DTO 的 objectId/objectName、楼层名称或模板 code/name 若是后端映射／组装字段，应确认一级列对应关系；不要擅自替换列名。
- 保留业务筛选参数和现有响应结构。内部信息点配置、值、枚举、时间和单位不追加到一级名单。
- GET 使用路径或契约明确的查询参数，不发送 JSON 请求体；POST 位置以接口契约为准。
- 业务接口和组件库是否接收并透传 withColumns 仍要确认。根应用 http.ts、组件库 Xsync、legacy Xsync 的公共参数方式按各接口备注区分。
- 五个专用 dashboard 封装会重建请求体；系统图组件库请求只拆出既有参数。若确认开放一级参数，应同步调整封装而非只修改调用处。


### 第四阶段策略响应边界

策略 DTO 的一级状态／开关时间已被前端消费，不代表它们就是 BDTP 可选原始列。末级泵组按一级 objectId/objectLocalName 对齐 id/localName 仍需映射确认。runningPlan、字段来源及干预时间映射、openCloseTimes 内部字段不参与补列。前端生成的 startDateTime、控制项 infoCode/name/components/options 等不当成返回原始列。

### 第五阶段事件响应边界

事件 DTO 的 solveProcess、importanceDegree、exceptionStartTime 等第一层字段已被消费，不代表它们就是内部 BDTP 主对象的原始列。originalProblem、relatedRiskEvents／riskEvents、instances 及关联空间的内部字段仅作消费参考。未建立主对象映射时不生成可复制 withColumns 数组；后端服务复用和定时任务不能替代 queryRiskEventList 自身的前端调用证据。

### 第六至十二阶段补充边界

配置分组 groups/items、营业时间 customConfig、照度传感器列表、信息点定义和枚举子字段保持原结构。已消费的配置／统计／点位 DTO 不等于内部 BDTP 主对象原始列，未建立一级映射时不生成可复制列集。

SSE 使用订阅数组和现行前端事件名；原清单的后端类名与前端事件对应关系单独标注待确认。当前订阅封装没有接收 withColumns，不向订阅请求追加它。内部链路仅备查，没有 HTTP 请求体和前端直接入口；后端定时任务不伪装为页面触发。

## 第一层字段示例

```js
{
    code: "00000",
    count: 127,
    data: [{
        id: "<对象ID>",
        localName: "<对象名称>",
        classCode: "ACOTU",
        objType: "equipGroup",
        dynamicname: "<动态名称>",
        relObjIds: ["<关联对象ID>"]
    }]
}
```

第一层指 data[i] 自身字段。选择数组属性整体不等于递归选择内部内容。截图中的字段存在不代表所有接口消费它们，不通用追加。

## 第一阶段 · 通用对象和空间查询

| 接口 | 方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/instance/listObject` | POST | `['id', 'localName', 'floorId']` | 保持现有 |
| `/weakPower/treeEquipments` | POST | `['id', 'localName', 'classCode']` | 一级字段候选 |
| `/commonSpace/listSensorByServiceSpace` | POST | 一级字段候选：id、localName、floorLocalName。 | 一级字段候选 |
| `/commonSpace/listEquipmentServiceSpaceByEquipmentId` | POST | 一级字段候选：id、localName、floorId、floorLocalName。 | 一级字段候选 |
| `/commonSpace/listObjectServiceSpaceByObjectId` | POST | 仅主对象第一层候选：id、localName。 | 一级字段候选 |
| `/airTerminal/listPipelineByFloor` | POST | `['id', 'classCode', 'floorId']` | 一级字段候选 |
| `/system/querySystemListData` | POST | `['id', 'localName']` | 一级字段候选 |

### 查询通用对象

接口：`POST /instance/listObject`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 壳配置 `/shellRangeConfiguration` | 报告配置中的温度信息点空间选择；进入报告配置时查询具有 `tdb` 的空间，供温度点配置弹窗选择 | [报告配置](../../src/views/xshellConfiguration/configRight/ViewReportConfig.vue)、[温度点配置弹窗](../../src/views/xshellConfiguration/configRight/common/ModalTemperaturePointConfig.vue) |
| 壳配置 `/shellRangeConfiguration` | 空调末端管控空间范围的自定义白名单；点击“按信息点添加”，确认勾选条件后查询匹配空间 | [空间范围页面](../../src/views/xshellConfiguration/configRight/AirTerminalSpaceScopeSub.vue)、[按信息点添加](../../src/views/xshellConfiguration/configRight/composables/useSpaceWhitelistMerge.js)、[接口调用](../../src/views/xshellConfiguration/configRight/composables/useSpaceScopeDataAccess.js) |

#### 当前传参详情

报告配置：温度信息点空间：

```json
{
  "filterClassCodes": [
    "GeneralZone"
  ],
  "withColumns": [
    "id",
    "localName",
    "floorId"
  ],
  "filterInfoCodeRules": [
    "tdb"
  ]
}
```

配置中当前已传 withColumns；取消请求通过配置中的 signal 传递。

末端空间范围：按信息点添加：

```json
{
  "filterClassCodes": [
    "GeneralZone"
  ],
  "withColumns": [
    "id",
    "localName",
    "floorId"
  ],
  "filterInfoCodeRules": [
    "<勾选并去重的信息点编码>"
  ]
}
```

查询条件由用户勾选产生；当前已传三个对象列。

| 参数 | 传参说明 |
| --- | --- |
| `filterClassCodes` | 对象分类数组，当前空间查询固定为 GeneralZone。 |
| `withColumns` | 当前对象查询列；此字段目前只在通用对象查询的调用中已显式传递。 |
| `filterInfoCodeRules` | 信息点存在条件；报告配置为 tdb，空间白名单来自勾选条件。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id` | 空间去重、选中和白名单记录。 | [index.js](../../src/views/xshellConfiguration/utils/index.js)、[useSpaceScopeDataAccess.js](../../src/views/xshellConfiguration/configRight/composables/useSpaceScopeDataAccess.js) |
| `data[].localName` | 空间名称展示；转换为 spaceName 或树节点 name。 | [index.js](../../src/views/xshellConfiguration/utils/index.js)、[useSpaceScopeDataAccess.js](../../src/views/xshellConfiguration/configRight/composables/useSpaceScopeDataAccess.js) |
| `data[].floorId` | 定位楼层和楼栋缓存，按位置组树。 | [index.js](../../src/views/xshellConfiguration/utils/index.js) |
| `data[].floorName`、`data[].floorSequenceId`、`data[].buildingName`、`data[].buildingSequenceId` | 楼层／楼栋缓存未给出对应值时，作为名称和排序的兜底读取；不属于当前已传的三个查询列。 | [useSpaceScopeDataAccess.js](../../src/views/xshellConfiguration/configRight/composables/useSpaceScopeDataAccess.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

`['id', 'localName', 'floorId']`

只列当前主对象第一层字段；不递归筛选关联对象、树节点和信息点配置。

```js
withColumns: [
  "id",
  "localName",
  "floorId"
]
```

#### 响应结构和使用边界

本接口原有响应结构：空间对象列表；楼层与楼栋信息优先由前端缓存补齐

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

当前已传 id/localName/floorId，保持现有。响应第一层的 floorName/floorSequenceId/buildingName/buildingSequenceId 为位置缓存未给值时的兜底；如要额外补齐，应确认这几个一级字段，而不是对子树补列。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 弱电设备树

接口：`POST /weakPower/treeEquipments`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 弱电感知 `/WE` | 设备关系树；进入页面或切换所属系统后加载树，支撑设备搜索、节点悬浮和点击详情 | [弱电页面](../../src/views/MonitoringWE/index.vue)、[切换系统查询](../../src/views/MonitoringWE/hooks/useCommonConfig.js) |

#### 当前传参详情

当前系统设备树：

```json
{
  "runningMonitorSecondType": "<当前系统.runningMonitorSecondType>",
  "systemId": "<当前系统.systemId>"
}
```

请求配置中另传 cancelToken；当前请求体没有 withColumns。

| 参数 | 传参说明 |
| --- | --- |
| `runningMonitorSecondType` | 监控子类型；来自当前系统或组件配置。 |
| `systemId` | 系统标识；项目图场景使用项目ID。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

一级表列主节点自身的 id/localName/classCode；children 的递归结构只作消费参考，withColumns 不逐层筛选。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `node.id` | 设备ID收集、对象缓存、搜索和节点定位。 | [index.js](../../src/views/MonitoringWE/utils/index.js) |
| `node.localName` | 树节点名称、搜索名称和悬浮对象名称。 | [index.js](../../src/views/MonitoringWE/utils/index.js)、[index.vue](../../src/views/MonitoringWE/TreeGraph/index.vue) |
| `node.classCode` | 对象分类，构建分类与设备ID映射供订阅和详情使用。 | [index.js](../../src/views/MonitoringWE/utils/index.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `node.children` | 递归遍历、树剪枝、子树ID收集和树形展示。 | [index.js](../../src/views/MonitoringWE/utils/index.js) |

#### withColumns 第一层建议

`['id', 'localName', 'classCode']`

只列当前主对象第一层字段；不递归筛选关联对象、树节点和信息点配置。

```js
withColumns: [
  "id",
  "localName",
  "classCode"
]
```

#### 响应结构和使用边界

本接口原有响应结构：每层节点及 `children` 树结构

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

字段名单只针对主节点／主对象的 id、localName、classCode。children 递归读取和树剪枝继续保留，但不要求此 withColumns 逐层筛选 children 内属性。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 服务空间关联传感器

接口：`POST /commonSpace/listSensorByServiceSpace`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 空调末端 `/ac-operation-control` | 空间详情抽屉的“环境品质”页签；选中空间并加载环境品质时查询关联传感器和所在空间 | [页签挂载](../../src/views/ACOperationControl/index.vue)、[环境品质查询](../../src/views/Common/environmentalQuality/index.vue) |
| 旧版通风感知 `src/views/ventilation-perception` | 旧版空间详情的“环境品质”页签同样接入该查询；当前 `/ventilation-perception` 路由指向升级版，不能据此认定升级版仍使用此接口 | [旧版页面](../../src/views/ventilation-perception/index.vue)、[升级版页面](../../src/views/VentPerceptionUpgraded/index.vue) |

#### 当前传参详情

空间环境品质：

```json
{
  "spaceId": "<props.spaceId>"
}
```

projectId 由公共请求层默认补入。

| 参数 | 传参说明 |
| --- | --- |
| `spaceId` | 当前空间ID。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id` | 点击传感器名称时，作为 objId 跳转到实例详情。 | [associatedSensors.vue](../../src/views/Common/environmentalQuality/associatedSensors.vue) |
| `data[].localName` | 传感器名称展示。 | [associatedSensors.vue](../../src/views/Common/environmentalQuality/associatedSensors.vue) |
| `data[].floorLocalName` | 传感器楼层标签。 | [associatedSensors.vue](../../src/views/Common/environmentalQuality/associatedSensors.vue) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].spaces` | 遍历关联空间列表及判断名称分隔符。 | [associatedSensors.vue](../../src/views/Common/environmentalQuality/associatedSensors.vue) |
| `data[].spaces[].id` | 点击关联空间名称时跳转到空间实例详情。 | [associatedSensors.vue](../../src/views/Common/environmentalQuality/associatedSensors.vue) |
| `data[].spaces[].localName` | 关联空间名称展示。 | [associatedSensors.vue](../../src/views/Common/environmentalQuality/associatedSensors.vue) |

#### withColumns 第一层建议

一级字段候选：id、localName、floorLocalName。

floorLocalName 是本接口直接展示的一级字段；若该字段由后端附加而非原始对象列，保持组装，不强行下发。spaces 内的 id/localName 只列作嵌套消费，不再建议为其补列。

```js
withColumns: [
  "id",
  "localName",
  "floorLocalName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：传感器 `floorLocalName`、`spaces` 及空间的标识和名称

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

按一级字段对齐传感器名称、标识和楼层名称。spaces 内的空间名称和跳转ID只是接口子结构消费，本次不为关联空间另外制定 withColumns。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 设备服务空间

接口：`POST /commonSpace/listEquipmentServiceSpaceByEquipmentId`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 旧版通风感知 `src/views/ventilation-perception` | 设备详情的“设备服务空间”页签；组件挂载或设备 ID 改变后查询空间，展示实时参数并联动地图；当前通风路由已切换升级版 | [旧版页签挂载](../../src/views/ventilation-perception/index.vue)、[服务空间组件](../../src/components/equipment-service-space/index.vue) |

#### 当前传参详情

旧通风设备服务空间：

```json
{
  "equipmentId": "<props.id>",
  "runningMonitorSecondType": "<props.runningMonitorSecondType || props.runningMonitorType>",
  "templateCode": "DETAIL"
}
```

默认 loadData 调用；模块位于旧版通风源码，当前通风路由已指向升级版。

| 参数 | 传参说明 |
| --- | --- |
| `equipmentId` | 当前设备ID。 |
| `runningMonitorSecondType` | 监控子类型；来自当前系统或组件配置。 |
| `templateCode` | 信息点模板编码，当前设备服务空间使用 DETAIL。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

group 为 relInfoCodeGroupConfigs 中的分组，child 为 groupChildren 中的子分组，info 为 relInfoCodeConfigs 中的信息点；使用模块为旧版通风源码。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id` | 列表键、空间参数匹配、实例跳转和地图关联匹配。 | [index.vue](../../src/components/equipment-service-space/index.vue) |
| `data[].localName` | 服务空间名称。 | [index.vue](../../src/components/equipment-service-space/index.vue) |
| `data[].floorId` | 本楼层／跨楼层判断；点击切换楼层，悬浮过滤其他楼层。 | [index.vue](../../src/components/equipment-service-space/index.vue)、[useVentMapScene.js](../../src/views/ventilation-perception/vent-map/useVentMapScene.js) |
| `data[].floorLocalName` | 楼层标签。 | [index.vue](../../src/components/equipment-service-space/index.vue) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].relInfoCodeGroupConfigs` | 遍历空间的信息点分组，提取展示参数。 | [index.vue](../../src/components/equipment-service-space/index.vue) |
| `group.groupCode`、`group.groupChildren` | 筛选 curveStatistic/currentStatistic，再遍历子分组。 | [index.vue](../../src/components/equipment-service-space/index.vue) |
| `child.groupName`、`child.groupOrder`、`child.relInfoCodeConfigs` | 参数组名兜底、组序记录和信息点遍历。 | [index.vue](../../src/components/equipment-service-space/index.vue) |
| `info.infoCodeType` | 仅提取 IOT_RUNNING 类型的信息点。 | [index.vue](../../src/components/equipment-service-space/index.vue) |
| `info.infoCodeName`、`info.dataValue`、`info.unit` | 展示参数名称、数值和单位。 | [index.vue](../../src/components/equipment-service-space/index.vue) |

#### withColumns 第一层建议

一级字段候选：id、localName、floorId、floorLocalName。

floorId 用于跨楼层交互，floorLocalName 用于一级标签展示；若名称由后端组装，应保留组装。relInfoCodeGroupConfigs 内的组名、信息点、单位和数据值不由本次 withColumns 控制。

```js
withColumns: [
  "id",
  "localName",
  "floorId",
  "floorLocalName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：`floorLocalName`、`relInfoCodeGroupConfigs`

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

一级标识和楼层字段用于列表、跳转和地图匹配。relInfoCodeGroupConfigs 内的 groupCode/groupChildren/relInfoCodeConfigs 及参数值继续返回，作为响应结构参考，不追加到一级名单。使用入口仍是旧版通风源码。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 对象服务空间树

接口：`POST /commonSpace/listObjectServiceSpaceByObjectId`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 空调末端 `/ac-operation-control` | 控制台“需求目标”的工况项服务空间；打开服务空间浮层时查询对象服务的空间树 | [工况项挂载](../../src/views/ACOperationControl/Controls/RequirementTarget/WorkCondition.vue)、[服务空间浮层](../../src/views/ACOperationControl/Controls/RequirementTarget/PopoverServiceSpace.vue) |
| 需求管理 `/demand-management/:type/home`，兼容入口 `/demand-management-:type` | 空调需求配置的工况项／泵服务空间；点击查看服务空间时查询楼栋、楼层和空间树 | [空调工况配置](../../src/views/DemandManagementHome/right-demand-config-ac/widgets/WorkCondition.vue)、[泵服务空间](../../src/views/DemandManagementHome/components/PumpServiceSpace.vue) |
| 运行标准 `/operation-criterion` | 特殊工况卡片的“服务空间”入口；点击后查询并展示服务空间树 | [特殊工况卡片](../../src/views/operationCriterion/components/specialPartial/partialCard.vue) |

#### 当前传参详情

末端／需求管理／运行标准：

```json
{
  "objectId": "<当前对象或泵的 id>",
  "projectId": "<当前项目ID>"
}
```

三个调用处的结构相同；请求配置中另传 signal。

| 参数 | 传参说明 |
| --- | --- |
| `objectId` | 当前对象或泵ID。 |
| `projectId` | 项目标识；未显式传入时由 http.ts 默认补入。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

node 在一级表中表示当前根层主记录；floors/spaces 中相同字段的递归读取属于嵌套结构，不用于逐层补列。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `node.localName` | 各层名称转成 name，交给 m-tree 展示。 | [PopoverServiceSpace.vue](../../src/views/ACOperationControl/Controls/RequirementTarget/PopoverServiceSpace.vue) |
| `node.id` | 作为树节点标识由 m-tree 消费；页面转换函数不重新构造该字段。 | [PopoverServiceSpace.vue](../../src/views/ACOperationControl/Controls/RequirementTarget/PopoverServiceSpace.vue)、[Meri TreeNode 类型](../../node_modules/meri-plus/dist/packages/components/tree/src/TreeProps.d.ts) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `node.floors` | 楼栋下的楼层数组转成 children，并递归转换。 | [PopoverServiceSpace.vue](../../src/views/ACOperationControl/Controls/RequirementTarget/PopoverServiceSpace.vue) |
| `node.spaces` | 楼层下的空间数组转成 children，并递归转换。 | [PopoverServiceSpace.vue](../../src/views/ACOperationControl/Controls/RequirementTarget/PopoverServiceSpace.vue) |

#### withColumns 第一层建议

仅主对象第一层候选：id、localName。

删除原先“楼栋、楼层、空间各层都补列”的建议。floors/spaces 内的字段继续按接口原有逻辑返回，不通过此字段列表递归筛选。

```js
withColumns: [
  "id",
  "localName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：`floors`、`spaces`；后端组树所需的归属和关系字段

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

本次仅对齐主对象第一层 id/localName。前端仍将 floors/spaces 转换成 children 并展示名称，但不再给楼栋、楼层、空间的每一层分别建议查询列。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 楼层管道列表

接口：`POST /airTerminal/listPipelineByFloor`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 空调末端 `/ac-operation-control` | 楼层地图的管道显示；当前楼层有效、管道开关开启且该楼层未缓存管道时查询并渲染 | [管道请求触发](../../src/views/ACOperationControl/BuildingFloorMap/useMapHook.js)、[楼层地图](../../src/views/ACOperationControl/BuildingFloorMap/BuildingFloorScene.js) |

#### 当前传参详情

当前楼层管道：

```json
{
  "projectId": "<base.projectId>",
  "floorId": "<当前楼层.id>"
}
```

开启管道显示且楼层未缓存时请求；另通过配置传 cancelToken。

| 参数 | 传参说明 |
| --- | --- |
| `projectId` | 项目标识；未显式传入时由 http.ts 默认补入。 |
| `floorId` | 当前楼层ID。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id` | 匹配模型资源的 meshRef.SourceId，关联对象与网格。 | [GraphResourceManager.js](../../src/views/GraphMVC/utils/GraphResourceManager.js) |
| `data[].classCode` | 加载模型类别、分类合并管道、选择管道颜色。 | [GraphResourceManager.js](../../src/views/GraphMVC/utils/GraphResourceManager.js)、[BuildingFloorScene.js](../../src/views/ACOperationControl/BuildingFloorMap/BuildingFloorScene.js) |
| `data[].floorId` | 当前楼层过滤、按楼层组织资源和合并结果。 | [BuildingFloorScene.js](../../src/views/ACOperationControl/BuildingFloorMap/BuildingFloorScene.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

`['id', 'classCode', 'floorId']`

只列当前主对象第一层字段；不递归筛选关联对象、树节点和信息点配置。

```js
withColumns: [
  "id",
  "classCode",
  "floorId"
]
```

#### 响应结构和使用边界

本接口原有响应结构：管道对象列表；模型资源由独立加载器取得

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

当前管道对象的第一层 id/classCode/floorId 用于网格匹配、分类和楼层过滤。网格、矩阵和材质来自独立加载器；无需据此补内部网格属性。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 系统筛选列表

接口：`POST /system/querySystemListData`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 运行日志 `/operationLog` | 高级筛选中的“所属系统”下拉框；筛选组件初始化时加载系统列表，选择后限制操作对象和日志范围 | [高级筛选](../../src/views/operationLog/component/moreFilter.vue) |

#### 当前传参详情

运行日志：所属系统筛选：

```json
{
  "criteria": {
    "objType": "system",
    "valid": 1
  }
}
```

projectId 默认补入；coolingSystemList 封装未找到实际调用，不列为业务场景。

| 参数 | 传参说明 |
| --- | --- |
| `criteria` | 筛选条件对象，日志系统筛选为 objType=system、valid=1。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id` | 生成系统下拉选项ID，选中后作为 systemId 筛选条件。 | [moreFilter.vue](../../src/views/operationLog/component/moreFilter.vue) |
| `data[].localName` | 系统下拉选项名称，空值显示占位文本。 | [moreFilter.vue](../../src/views/operationLog/component/moreFilter.vue) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

`['id', 'localName']`

只列当前主对象第一层字段；不递归筛选关联对象、树节点和信息点配置。

```js
withColumns: [
  "id",
  "localName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：系统对象列表

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

运行日志直接消费一级 id/localName；筛选字段 criteria 不等于返回列。未找到实际调用的其他封装不扩大当前建议。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第二阶段 · 运行监控和驾驶舱

| 接口 | 方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/dashboard/batchQueryPeriodData` | POST | 基础候选 `['id', 'localName']` | 一级字段候选 |
| `/dashboard/getChillerLoad` | POST | 一级列待确认，不从 data 内曲线字段推导。 | 一级列待确认 |
| `/dashboard/getChillingTemp` | POST | 一级列待确认，不从 data 内温度序列推导。 | 一级列待确认 |
| `/dashboard/getFreezingTempDiff` | POST | 一级列待确认，不从 data 内温差序列推导。 | 一级列待确认 |
| `/dashboard/getFreezingTemp` | POST | 一级列待确认，不从 data 内供水温度序列推导。 | 一级列待确认 |
| `/dashboard/getFreezingSecondary` | POST | 一级 objectName 映射确认后，候选 localName。 | 一级字段候选 |
| `/running-monitor/queryObjectGroupInfoBySystemId` | POST | 一级作用对象及列集待确认；删除设备／空间／管网字段并集。 | 一级列待确认 |
| `/running-monitor/queryEquipOrSpaceHoverInfo` | POST | 按已确认一级消费，候选 localName。 | 一级字段候选 |
| `/running-monitor/queryInfoCodeConfigByObjectIds` | POST | 一级对象标识映射确认后，候选 id。 | 一级字段候选 |
| `/running-monitor/batchQueryInfoCodeConfig` | POST | 一级作用对象待确认，不从信息点数组或映射键推导。 | 一级列待确认 |
| `/running-monitor/queryInfoCodeConfigByOneObjectId` | POST | 暂无完整字段建议 | 调用待确认 |
| `/running-monitor/queryInfoCodeConfigByObjectId` | POST | 暂无完整字段建议 | 调用待确认 |

### 历史分精度数据

接口：`POST /dashboard/batchQueryPeriodData`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 空调冷源 `/ACAC` | 运行监控看板的运行数据曲线；切换运行数据标签或刷新曲线，加载冷冻侧、冷却侧等配置曲线；蓄冷相关曲线单独按小时查询 | [看板曲线查询](../../src/views/ACAC/hooks/useMonitoringBoard.js) |
| 空调热源 `/system/ACAH` | 热源运行监控看板；切换运行数据标签或刷新曲线，按配置查询一次侧、二次侧等运行数据，具体标签受系统配置控制 | [热源曲线查询](../../src/views/System-Heat-Source/hooks/useMonitoringBoard.js) |
| 运行分析 `/runAnalysis` | 分组分析图表；按选中日期、分组和对象加载 15 分钟曲线 | [分组分析](../../src/views/runAnalysis/hooks/useQueryChartDataHook.js) |
| 运行分析 `/runAnalysis` | 设备分析图表；按选中设备、信息点和日期加载 5 分钟曲线 | [设备分析](../../src/views/runAnalysis/hooks/useEquipAnalysis.js) |
| 光伏 `/system/SEEA` | 运行监控曲线；按日、月、年视图及配置粒度刷新发电量等曲线 | [光伏监控曲线](../../src/views/SEEA/hooks/useMonitorHook.js) |
| 光伏 `/system/SEEA` | 控制区年度累计发电量；加载系统信息点后，查询当年至次年零点的年度累计值 | [光伏控制区](../../src/views/SEEA/right/OperatingControl.vue) |
| 传统运行监控热源看板 | 市政热站、燃气锅炉等看板图表；显示对应热源看板时按模板整理对象和信息点，查询当天 15 分钟曲线；展示由看板配置和路由分支决定 | [热源看板组件](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/HeatEcharts/index.vue)、[曲线查询](../../src/views/operationMonitoring/hooks/useHeatEcharts.js)、[另一套热源源码](../../src/views/ACoperationMonitoring/hooks/useHeatEcharts.js) |

#### 当前传参详情

冷源／热源看板：

```json
{
  "beginDate": "<initTimes 返回的开始时间>",
  "endDate": "<initTimes 返回的结束时间>",
  "enumTime": "<5min 或 1h>",
  "infoCodes": [
    "<看板信息点编码>"
  ],
  "objectIds": [
    "<看板对象ID>"
  ]
}
```

按标签和配置查询；冷源蓄冷相关曲线另固定 1h。

运行分析：分组曲线：

```json
{
  "beginDate": "<选中日期 YYYYMMDD000000>",
  "endDate": "<次日 YYYYMMDD000000>",
  "enumTime": "15min",
  "infoCodes": [
    "<分组信息点编码>"
  ],
  "objectIds": [
    "<分组对象ID>"
  ]
}
```

对象ID去重；设备分析使用同类结构，enumTime 为 5min。

传统热源看板：

```json
{
  "beginDate": "<当天起始 YYYY-MM-DD HH:mm:ss>",
  "endDate": "<当天结束 YYYY-MM-DD HH:mm:ss>",
  "enumTime": "15min",
  "infoCodes": [
    "<模板信息点编码，去重>"
  ],
  "objectIds": [
    "<模板对象ID，去重>"
  ]
}
```

看板显示分支决定是否触发。

光伏：运行曲线：

```json
{
  "beginDate": "<视图开始时间>",
  "endDate": "<视图结束时间>",
  "enumTime": "<视图粒度，如 15min、1d、1m>",
  "infoCodes": [
    "<光伏信息点编码>"
  ],
  "objectIds": [
    "<光伏对象ID>"
  ]
}
```

按日／月／年视图变化。

光伏：年度累计发电量：

```json
{
  "beginDate": "<当年零点 YYYYMMDDHHmmss>",
  "endDate": "<次年零点 YYYYMMDDHHmmss>",
  "enumTime": "1y",
  "infoCodes": [
    "accddailyCumulativeEnergy"
  ],
  "objectIds": [
    "<systemId>"
  ]
}
```

控制区系统信息点加载后查询年度累计值。

| 参数 | 传参说明 |
| --- | --- |
| `beginDate` | 历史数据开始时间，不同调用场景的格式以示例为准。 |
| `endDate` | 历史数据结束时间，不同调用场景的格式以示例为准。 |
| `enumTime` | 分精度粒度，如 5min、15min、1h、1d、1m、1y。 |
| `infoCodes` | 要查询的信息点编码数组，与对象查询列不同。 |
| `objectIds` | 要查询的对象ID数组。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].objectId` | 匹配对象与曲线；设备分析用它查设备缓存。 | [useMonitoringBoard.js](../../src/views/ACAC/hooks/useMonitoringBoard.js)、[useQueryChartDataHook.js](../../src/views/runAnalysis/hooks/useQueryChartDataHook.js) |
| `data[].objectName` | 设备分析名称优先取响应名称，热源看板将名称透传到图表。 | [index.js](../../src/views/runAnalysis/utils/index.js)、[useHeatEcharts.js](../../src/views/operationMonitoring/hooks/useHeatEcharts.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].data` | 遍历对象的信息点序列。 | [useMonitoringBoard.js](../../src/views/ACAC/hooks/useMonitoringBoard.js) |
| `data[].data[].infoCode` | 按信息点编码组织和匹配曲线。 | [useMonitoringBoard.js](../../src/views/ACAC/hooks/useMonitoringBoard.js)、[useQueryChartDataHook.js](../../src/views/runAnalysis/hooks/useQueryChartDataHook.js) |
| `data[].data[].data` | 遍历信息点的采样序列。 | [useQueryChartDataHook.js](../../src/views/runAnalysis/hooks/useQueryChartDataHook.js) |
| `data[].data[].data[].time` | 时间格式化并对齐图表时间轴。 | [useMonitoringBoard.js](../../src/views/ACAC/hooks/useMonitoringBoard.js)、[useQueryChartDataHook.js](../../src/views/runAnalysis/hooks/useQueryChartDataHook.js) |
| `data[].data[].data[].ipValue` | 转为图表数值或累计发电量。 | [useQueryChartDataHook.js](../../src/views/runAnalysis/hooks/useQueryChartDataHook.js)、[OperatingControl.vue](../../src/views/SEEA/right/OperatingControl.vue) |

#### withColumns 第一层建议

基础候选 `['id', 'localName']`

仅依据主对象一级 objectId/objectName，对 id/localName 的列映射仍需确认。data[].infoCode/time/ipValue 不追加。

```js
withColumns: [
  "id",
  "localName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：对象、信息点与采样序列

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

第一层 objectId/objectName 用于对象匹配和名称；映射到原始对象 id/localName 需确认。data 内的 infoCode/time/ipValue 仍用于曲线，但不受本次 withColumns 控制。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷机运行曲线

接口：`POST /dashboard/getChillerLoad`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统冷源／冷热源运行监控的系统运行看板 | 打开冷源看板图表弹窗，加载“冷机运行”曲线；两套监控目录均有调用 | [看板入口](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/index.vue)、[冷机曲线](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue)、[另一套冷源图表](../../src/views/ACoperationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### 当前传参详情

系统运行看板图表弹窗：

```json
{
  "systemId": "<props.tabId>",
  "systemCode": "ACCC"
}
```

调用处只传 systemId；echarts.ts 重建请求体并补固定 systemCode。仅在调用处加 withColumns 会被丢弃。

| 参数 | 传参说明 |
| --- | --- |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemCode` | 系统类型，五个 dashboard 专用封装固定补为 ACCC。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data` | 成功后判断返回数组是否有记录；二次侧遍历各泵组，其他接口取首条记录。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectName`、`data[0].data[].infoCodeName` | 曲线名称优先取 objectName，缺失时兜底取 infoCodeName。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectId` | 曲线标识优先取 objectId，缺失时用名称兜底。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data` | 遍历采样值序列。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data[].ipValue` | 转成两位小数的曲线值，空值按现有逻辑处理。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### withColumns 第一层建议

一级列待确认，不从 data 内曲线字段推导。

目前明确消费的是内部曲线序列的 objectId/objectName/infoCodeName/ipValue；未建立当前 withColumns 主对象一级字段的证据，不据嵌套消费生成可复制数组。

#### 响应结构和使用边界

本接口原有响应结构：曲线标识、名称、采样值

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

直接消费的是 data 内部曲线，不据此制定一级对象列。五个专用 dashboard 封装重建参数，若最终确认开放 withColumns，仍需改封装，调用处单独增加字段会被丢弃。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷却侧温度分析

接口：`POST /dashboard/getChillingTemp`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统冷源／冷热源运行监控的系统运行看板 | 看板图表弹窗中的“冷却侧温度分析”，初始化时查询供展示和排序的温度序列 | [温度曲线](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### 当前传参详情

系统运行看板图表弹窗：

```json
{
  "systemId": "<props.tabId>",
  "systemCode": "ACCC"
}
```

调用处只传 systemId；echarts.ts 重建请求体并补固定 systemCode。仅在调用处加 withColumns 会被丢弃。

| 参数 | 传参说明 |
| --- | --- |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemCode` | 系统类型，五个 dashboard 专用封装固定补为 ACCC。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data` | 成功后判断返回数组是否有记录；二次侧遍历各泵组，其他接口取首条记录。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].infoCode` | 按当前接口对应的信息点编码筛选和排序。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectName`、`data[0].data[].infoCodeName` | 曲线名称优先取 objectName，缺失时兜底取 infoCodeName。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectId` | 曲线标识优先取 objectId，缺失时用名称兜底。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data` | 遍历采样值序列。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data[].ipValue` | 转成两位小数的曲线值，空值按现有逻辑处理。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### withColumns 第一层建议

一级列待确认，不从 data 内温度序列推导。

infoCode、采样值和序列名称来自内部曲线结构，不据此追加到主对象一级列。

#### 响应结构和使用边界

本接口原有响应结构：曲线标识、名称、信息点编码、采样值

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

内部温度序列的编码、名称和值只作消费参考。若确认一级作用对象后补参数，须同步改 echarts.ts 的请求体重建。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷冻侧供回水温差

接口：`POST /dashboard/getFreezingTempDiff`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统冷源／冷热源运行监控的系统运行看板 | 看板图表弹窗中的“冷冻侧供回水温差”，初始化时查询实际值和设定值序列 | [温差曲线](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### 当前传参详情

系统运行看板图表弹窗：

```json
{
  "systemId": "<props.tabId>",
  "systemCode": "ACCC"
}
```

调用处只传 systemId；echarts.ts 重建请求体并补固定 systemCode。仅在调用处加 withColumns 会被丢弃。

| 参数 | 传参说明 |
| --- | --- |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemCode` | 系统类型，五个 dashboard 专用封装固定补为 ACCC。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data` | 成功后判断返回数组是否有记录；二次侧遍历各泵组，其他接口取首条记录。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].infoCode` | 按当前接口对应的信息点编码筛选和排序。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectName`、`data[0].data[].infoCodeName` | 曲线名称优先取 objectName，缺失时兜底取 infoCodeName。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectId` | 曲线标识优先取 objectId，缺失时用名称兜底。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data` | 遍历采样值序列。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data[].ipValue` | 转成两位小数的曲线值，空值按现有逻辑处理。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### withColumns 第一层建议

一级列待确认，不从 data 内温差序列推导。

信息点编码、序列名称和采样值属于内部曲线结构，不属于本次一级字段名单。

#### 响应结构和使用边界

本接口原有响应结构：曲线标识、名称、信息点编码、采样值

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

内部温差序列不纳入一级字段建议。请求封装仍只提取 systemId 并补 systemCode。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷冻侧供水温度

接口：`POST /dashboard/getFreezingTemp`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统冷源／冷热源运行监控的系统运行看板 | 看板图表弹窗中的“冷冻侧供水温度”，初始化时查询供水温度和设定值序列 | [供水温度曲线](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### 当前传参详情

系统运行看板图表弹窗：

```json
{
  "systemId": "<props.tabId>",
  "systemCode": "ACCC"
}
```

调用处只传 systemId；echarts.ts 重建请求体并补固定 systemCode。仅在调用处加 withColumns 会被丢弃。

| 参数 | 传参说明 |
| --- | --- |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemCode` | 系统类型，五个 dashboard 专用封装固定补为 ACCC。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data` | 成功后判断返回数组是否有记录；二次侧遍历各泵组，其他接口取首条记录。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].infoCode` | 按当前接口对应的信息点编码筛选和排序。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectName`、`data[0].data[].infoCodeName` | 曲线名称优先取 objectName，缺失时兜底取 infoCodeName。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].objectId` | 曲线标识优先取 objectId，缺失时用名称兜底。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data` | 遍历采样值序列。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[0].data[].data[].ipValue` | 转成两位小数的曲线值，空值按现有逻辑处理。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### withColumns 第一层建议

一级列待确认，不从 data 内供水温度序列推导。

不再把内部曲线字段映射成未经确认的一级列；待确认实际主对象和一级列名。

#### 响应结构和使用边界

本接口原有响应结构：曲线标识、名称、信息点编码、采样值

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

内部供水温度序列不纳入一级名单，先对齐真正的主对象一级字段。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷冻二次侧曲线

接口：`POST /dashboard/getFreezingSecondary`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统冷源／冷热源运行监控的系统运行看板 | 看板图表弹窗中的“冷冻二次侧”，按泵组名称展示分支温差和供回水温度序列 | [二次侧曲线](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### 当前传参详情

系统运行看板图表弹窗：

```json
{
  "systemId": "<props.tabId>",
  "systemCode": "ACCC"
}
```

调用处只传 systemId；echarts.ts 重建请求体并补固定 systemCode。仅在调用处加 withColumns 会被丢弃。

| 参数 | 传参说明 |
| --- | --- |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemCode` | 系统类型，五个 dashboard 专用封装固定补为 ACCC。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].objectName` | 泵组分区标题。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data` | 成功后判断返回数组是否有记录；二次侧遍历各泵组，其他接口取首条记录。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[].data[].infoCode` | 按当前接口对应的信息点编码筛选和排序。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[].data[].objectName`、`data[].data[].infoCodeName` | 曲线名称优先取 objectName，缺失时兜底取 infoCodeName。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[].data[].objectId` | 曲线标识优先取 objectId，缺失时用名称兜底。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[].data[].data` | 遍历采样值序列。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |
| `data[].data[].data[].ipValue` | 转成两位小数的曲线值，空值按现有逻辑处理。 | [EchartMain.vue](../../src/views/operationMonitoring/operationMonitoringAside/MonitoringDashboard/echarts/EchartMain.vue) |

#### withColumns 第一层建议

一级 objectName 映射确认后，候选 localName。

外层 objectName 用于泵组标题；与原始主对象 localName 的映射需确认。内部 data 的 infoCode、objectId、名称和 ipValue 不用于补列。

```js
withColumns: [
  "localName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：泵组名称、曲线标识、信息点编码、采样值

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

仅外层 objectName 是标题直接消费；localName 映射未确认前不能视作确定列。泵组 data 内的曲线内容不据此裁剪。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 系统三维模型对象

接口：`POST /running-monitor/queryObjectGroupInfoBySystemId`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控的模型视角／三维空间地图，两套监控目录均接入 | 当前系统或项目对象改变后加载设备、空间、管网和分类；模型页重建对象、选择默认楼层／空间视角并初始化设备状态 | [系统切换查询](../../src/views/operationMonitoring/hooks/useCommonConfig.js)、[模型视角](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue)、[另一套查询](../../src/views/ACoperationMonitoring/hooks/useCommonConfig.js) |

#### 当前传参详情

系统模型视角：

```json
{
  "projectId": "<当前项目ID>",
  "systemId": "<当前系统.systemId>",
  "systemClassCode": "<当前系统.classCode>",
  "graphTypeCode": "<当前系统.graphTypeCode>"
}
```

请求配置另传 signal。

项目模型视角：

```json
{
  "projectId": "<当前项目ID>",
  "systemId": "<当前项目ID>",
  "systemClassCode": "project",
  "graphTypeCode": "<当前图.graphTypeCode>"
}
```

diagramBaseObject 为 project 时，以项目ID作为 systemId。

| 参数 | 传参说明 |
| --- | --- |
| `projectId` | 项目标识；未显式传入时由 http.ts 默认补入。 |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemClassCode` | 系统分类；项目图使用 project。 |
| `graphTypeCode` | 当前图类型编码。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

下表记录聚合或图纸内部结构的实际消费，不构成当前主对象一级列证据。先确认 withColumns 实际控制的主对象；不从 spaces、equipment 或图元内部自动生成名单。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.equipments`、`data.spaces`、`data.meshes`、`data.classDefines` | 拆分设备、空间、管网和分类数据，进入模型重建。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue) |
| `data.equipments[].id`、`data.equipments[].classCode` | 模型匹配、设备分类和状态订阅。 | [useCommonConfig.js](../../src/views/operationMonitoring/hooks/useCommonConfig.js)、[EquipStateInfo.js](../../src/views/GraphMVC/graphScene/EquipStateInfo/EquipStateInfo.js) |
| `data.equipments[].localName` | 设备状态标记文字和详情名称。 | [EquipStateInfo.js](../../src/views/GraphMVC/graphScene/EquipStateInfo/EquipStateInfo.js) |
| `data.equipments[].objType`、`data.spaces[].objType` | 辨认空间对象，计算空间集合和默认视角。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue) |
| `data.equipments[].floorId`、`data.spaces[].floorId` | 收集楼层集合、选取楼层视角和过滤显示对象。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue)、[ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js) |
| `data.equipments[].spaceId`、`data.equipments[].inSpaceIds` | 统计空间归属；空间视角优先取 inSpaceIds 首项，再兜底 spaceId。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue)、[ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js) |
| `data.equipments[].bimLocation` | 状态图标位置和悬浮定位。 | [EquipStateInfo.js](../../src/views/GraphMVC/graphScene/EquipStateInfo/EquipStateInfo.js)、[ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js) |
| `data.equipments[].weight`、`data.equipments[].colorInfo` | 碰撞优先级和定制模型样式；仅提供相应配置时生效。 | [EquipStateInfo.js](../../src/views/GraphMVC/graphScene/EquipStateInfo/EquipStateInfo.js)、[ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js) |
| `data.spaces[].id`、`data.spaces[].localName` | 空间对象缓存、选中空间和返回导航名称。 | [ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js)、[useModelAngleScene.js](../../src/views/operationMonitoring/hooks/useModelAngleScene.js) |
| `data.spaces[].name` | 空间标签测量和显示，不能仅因已有 localName 就删去。 | [SpaceIconInfoCommon.js](../../src/views/GraphMVC/graphScene/SpaceIconInfoCommon/SpaceIconInfoCommon.js) |
| `data.spaces[].bimLocation` | 空间、标签和进入空间浮层定位。 | [Space.js](../../src/views/GraphMVC/graphScene/Space/Space.js)、[SpaceIconInfoCommon.js](../../src/views/GraphMVC/graphScene/SpaceIconInfoCommon/SpaceIconInfoCommon.js) |
| `data.spaces[].outline` | 单空间视角中生成轮廓网格，裁剪楼板和吊顶。 | [buildingTools.js](../../src/apm-3d/utils/buildingTools.js)、[ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js) |
| `data.spaces[].roomFuncType`、`data.spaces[].weight`、`data.spaces[].color` | 空间图标／颜色、碰撞权重、空间填充色；按配置使用。 | [SpaceIconInfoCommon.js](../../src/views/GraphMVC/graphScene/SpaceIconInfoCommon/SpaceIconInfoCommon.js)、[Space.js](../../src/views/GraphMVC/graphScene/Space/Space.js) |
| `data.meshes[].id`、`data.meshes[].classCode`、`data.meshes[].floorId` | 管道网格匹配、分类合并和楼层过滤。 | [ModelAngleScene.js](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/ModelAngleScene.js)、[GraphResourceManager.js](../../src/views/GraphMVC/utils/GraphResourceManager.js) |
| `data.meshes[].spaceId` | 统计空间归属，影响默认视角选择。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue) |
| `data.classDefines[].classCode`、`data.classDefines[].className` | 分类图例颜色与名称。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/ModelAngleScene/index.vue) |

#### withColumns 第一层建议

一级作用对象及列集待确认；删除设备／空间／管网字段并集。

已明确消费的字段主要位于 equipments/spaces/meshes/classDefines 内部。删除原来的十字段并集，不根据这些子结构内容推导本次 withColumns；先确认参数控制的是哪一个主对象记录。

#### 响应结构和使用边界

本接口原有响应结构：`equipments/spaces/meshes/classDefines`

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

取消原来的分类型字段并集。设备、空间和管网子对象的坐标、轮廓、归属等消费保留在参考表，不通过本次 withColumns 递归管理。一级主对象范围须结合接口实际契约确定。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 设备与空间悬浮详情

接口：`POST /running-monitor/queryEquipOrSpaceHoverInfo`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 旧通用悬浮卡片 `components/popupTips`，有效页面入口待确认 | 组件中有 hover 查询和标签、异常、巡检、运行参数展示逻辑，但未找到有效导入或挂载；旧版及升级版通风地图中的 `PopupTips` 标签均已注释 | [旧悬浮组件](../../src/components/popupTips/index.vue)、[旧通风地图](../../src/views/ventilation-perception/vent-map/index.vue)、[升级通风地图](../../src/views/VentPerceptionUpgraded/left/vent-map/index.vue) |

#### 当前传参详情

旧悬浮组件源码调用：

```json
{
  "iotDataRequestVos": [
    {
      "objectId": "<item.id>",
      "classCode": "<item.classCode>"
    }
  ],
  "graphTypeCode": "<item.graphTypeCode>",
  "objectType": "<item.objType>"
}
```

以实际调用为准；封装旧类型声明不同，有效页面挂载尚未确认。

| 参数 | 传参说明 |
| --- | --- |
| `iotDataRequestVos` | 悬浮对象数组，元素含 objectId 和 classCode。 |
| `graphTypeCode` | 当前图类型编码。 |
| `objectType` | 当前对象的 objType。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

这里列的是旧 popupTips 组件源码明确读取的字段，有效页面入口仍待确认。event 为 exceptionEventInfoList 中的事件；info 为运行参数或 linkCodes 中的关联信息点。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[0].localName` | 悬浮卡片对象名称。 | [index.vue](../../src/components/popupTips/index.vue) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[0].tagInfo.onlineStatusEnum`、`data[0].tagInfo.manualAutoStatus`、`data[0].tagInfo.localRemote`、`data[0].tagInfo.onOffState` | 生成在线、手自动、本地远程和开关标签。 | [index.vue](../../src/components/popupTips/index.vue) |
| `data[0].tagInfo.carbonDioxideDemandStatus`、`data[0].tagInfo.temperatureDemandStatus`、`data[0].tagInfo.abnormal`、`data[0].tagInfo.powerStatus` | 生成环境需求、异常和断电标签；异常列表中高低液位同时存在时去重。 | [index.vue](../../src/components/popupTips/index.vue) |
| `data[0].exceptionEventInfoList` | 异常列表判空、按时间排序并选取展示事件。 | [index.vue](../../src/components/popupTips/index.vue) |
| `event.instancesName`、`event.problemsNumber`、`event.problemsName`、`event.exceptionStartTime`、`event.importanceDegree` | 事件描述、触发时间与风险等级。 | [index.vue](../../src/components/popupTips/index.vue)、[viewUtils.js](../../src/utils/viewUtils.js) |
| `event.exceptionEventId`、`event.exceptionEventCode` | 异常详情跳转，前者缺失时兜底取后者。 | [envUtils.js](../../src/utils/envUtils.js) |
| `data[0].taskInfo.finishTime`、`data[0].taskInfo.lastUpdateBy` | 巡检完成日期与巡检人。 | [index.vue](../../src/components/popupTips/index.vue) |
| `data[0].riskEventIotFieldVos`、`info.name`、`info.linkCodes` | 遍历运行参数，显示名称和关联信息点。 | [index.vue](../../src/components/popupTips/index.vue) |
| `info.code`、`info.infoType`、`info.dataValue`、`info.dataTime` | 信息点跳转编码、可点击判定、参数值和更新时间。 | [index.vue](../../src/components/popupTips/index.vue) |
| `info.infoCodeType`、`info.unit`、`info.scale`、`info.dataSource`、`info.dataSources` | 按类型、单位、精度和枚举源格式化值；枚举项读取 code/name。 | [viewUtils.js](../../src/utils/viewUtils.js) |
| `info.dataValue[].localName` | infoCodeType=RWD_OBJECT_DETAIL 时拼接关联对象名称。 | [viewUtils.js](../../src/utils/viewUtils.js) |
| `timestamp` | 信息点未提供 dataTime 时的更新时间兜底。 | [index.vue](../../src/components/popupTips/index.vue) |

#### withColumns 第一层建议

按已确认一级消费，候选 localName。

一级 localName 用于卡片名称；tagInfo、taskInfo、exceptionEventInfoList、riskEventIotFieldVos 内的内容不加入名单。timestamp 是响应元信息，不是对象列。

```js
withColumns: [
  "localName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：标签、异常、巡检、运行参数及关联信息点

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

当前旧悬浮组件的一级直接读取为 localName。标签、异常、巡检、运行参数和 linkCodes 都是内部响应结构；保留既有消费记录，但不追加其内部属性。有效页面入口仍待确认。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 按对象查询信息点配置

接口：`POST /running-monitor/queryInfoCodeConfigByObjectIds`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控的旧设备详情、系统控制区和系统参数编辑，两套监控目录均接入 | 打开旧设备详情时初始化技术参数、运行参数和控制项；切换系统时初始化控制区；系统参数保存后刷新配置；未启用旧详情分支时不触发该详情链 | [旧设备详情](../../src/views/operationMonitoring/components/info/use-equipment.ts)、[系统控制区](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/index.vue)、[系统参数初始化](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useSystemIotInfo.js)、[保存后刷新](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/coldHotRunSet/coldHotSystemInfo/SystemForm.vue) |

#### 当前传参详情

旧设备详情／运行状态：

```json
{
  "objectIds": [
    "<设备ID，单ID转换为数组>"
  ],
  "systemId": "<当前系统ID>"
}
```

由 dataDockHandling 请求后递归写入全局池。

系统控制／系统参数刷新：

```json
{
  "objectIds": [
    "<当前系统ID>"
  ],
  "systemId": "<当前系统ID>"
}
```

进入系统控制或参数保存后刷新；看板同名本地函数使用其他系统运行参数接口。

| 参数 | 传参说明 |
| --- | --- |
| `objectIds` | 要查询的对象ID数组。 |
| `systemId` | 系统标识；项目图场景使用项目ID。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

group 为配置中的分组或 children 子分组；info 为 infoCodes、homeInfoCode、linkCodes 或 forceInfo 中的信息点。这里只列代码已读取的字段，未将仅出现于类型声明的 groupId 算作明确消费。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[objectId].objectId`、`data[objectId].id` | 初始化写池时兼容读取对象标识，未提供时使用映射键 objectId。 | [dataDockHandling.js](../../src/hooks/dataDockHandling.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[objectId]` | 以请求对象ID为键取得对象配置。 | [use-utils.ts](../../src/views/operationMonitoring/use-utils.ts) |
| `data[objectId].allInfoCode`、`data[objectId].controlInfoCode`、`data[objectId].homeInfoCode` | 初始化技术参数、运行参数、控制项和主页信息点。 | [use-equipment.ts](../../src/views/operationMonitoring/components/info/use-equipment.ts) |
| `group.groupName`、`group.infoCodes`、`group.children` | 按组名定位技术／运行参数；组标题、信息点列表和子分组递归展示。 | [use-equipment.ts](../../src/views/operationMonitoring/components/info/use-equipment.ts)、[EquipmentOperationInfo.vue](../../src/views/operationMonitoring/components/info/EquipmentOperationInfo.vue)、[use-utils.ts](../../src/views/operationMonitoring/use-utils.ts) |
| `info.infoCode`、`info.infoCodeType`、`info.objectId` | 标识信息点、判断写入 IoT／自定义池／事件池；objectId 缺失时继承当前对象。 | [dataDockHandling.js](../../src/hooks/dataDockHandling.js)、[use-equipment.ts](../../src/views/operationMonitoring/components/info/use-equipment.ts) |
| `info.name`、`info.parameterType`、`info.linkCodes` | 名称展示、运行参数可点击判定、关联信息点展示和跳转。 | [EquipmentInfoCodeList.vue](../../src/views/operationMonitoring/components/info/EquipmentInfoCodeList.vue) |
| `info.dataValue`、`info.dataValueName`、`info.dataTime`、`info.dataStatus`、`info.invalid`、`info.extendSetting` | 详情实时字段通过 getter 从全局池读取；初始化仍须返回相应实时数据。 | [use-equipment.ts](../../src/views/operationMonitoring/components/info/use-equipment.ts) |
| `info.unit`、`info.scale`、`info.dataSource`、`info.dataSource[].code`、`info.dataSource[].name` | 值、单位、精度、枚举显示和控制按钮选项。 | [viewUtils.js](../../src/utils/viewUtils.js)、[EquipmentParamsSet.vue](../../src/views/operationMonitoring/components/info/EquipmentParamsSet.vue) |
| `info.min`、`info.max` | 设定范围提示和数值表单校验，只有配置提供范围时使用。 | [use-utils.ts](../../src/views/operationMonitoring/use-utils.ts) |
| `info.forceModel`、`info.forceInfo`、`info.forceInfo[].ordered`、`info.ordered` | 强制控制开关、强制参数列表及控制项排序。 | [EquipmentParamsSet.vue](../../src/views/operationMonitoring/components/info/EquipmentParamsSet.vue)、[use-utils.ts](../../src/views/operationMonitoring/use-utils.ts) |
| `info.createTime` | 主页及控制项格式化时转换创建时间。 | [use-utils.ts](../../src/views/operationMonitoring/use-utils.ts) |
| `data[objectId].extraInfo` | 状态键值映射，初始化写入池，后续用于运行和在线等状态展示。 | [dataDockHandling.js](../../src/hooks/dataDockHandling.js)、[use-equipment.ts](../../src/views/operationMonitoring/components/info/use-equipment.ts) |

#### withColumns 第一层建议

一级对象标识映射确认后，候选 id。

初始化兼容读取 data[objectId].id/objectId，缺失时用映射键；id 列映射需确认。allInfoCode/controlInfoCode/homeInfoCode/extraInfo 内的配置和值不由本次 withColumns 控制。

```js
withColumns: [
  "id"
]
```

#### 响应结构和使用边界

本接口原有响应结构：分组、信息点配置、实时值和 `extraInfo`

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

只对齐主对象一级标识。信息点分组、类型、范围、枚举、单位和实时字段属于内部配置，不再以“模板依赖”方式追加到一级名单。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 批量查询信息点配置

接口：`POST /running-monitor/batchQueryInfoCodeConfig`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控模型／系统图；通用系统状态感知 `/system/:majorCode` 的关系图；传统热源看板 | 模型设备批量初始化运行、在线、控返状态；系统图初始化 `rcRunStatus`；热源看板加载底部实时参数 | [模型及系统图状态](../../src/views/operationMonitoring/hooks/useCommonConfig.js)、[通用系统关系图](../../src/views/System/hooks/useRelationChart.js)、[热源底部参数](../../src/views/operationMonitoring/hooks/useHeatEcharts.js)、[另一套批量初始化](../../src/views/ACoperationMonitoring/hooks/useCommonConfig.js) |

#### 当前传参详情

模型设备状态：

```json
{
  "projectId": "<当前项目ID>",
  "systemId": "<当前系统ID>",
  "systemClassCode": "<当前系统classCode>",
  "object": [
    {
      "objectId": "<设备ID>",
      "infoCodes": [
        "runStatus",
        "onlineStatus",
        "orderFailAlarm"
      ]
    }
  ]
}
```

project 图使用 systemId=项目ID、systemClassCode=project；配置另传 signal。

系统图状态：

```json
{
  "projectId": "<当前项目ID>",
  "systemId": "<当前系统ID>",
  "systemClassCode": "<当前系统classCode>",
  "object": [
    {
      "objectId": "<图中设备ID>",
      "infoCodes": [
        "rcRunStatus"
      ]
    }
  ]
}
```

传统运行监控与通用系统关系图均有这一场景。

传统热源看板底部参数：

```json
{
  "object": [
    {
      "objectId": "<systemId>",
      "infoCodes": [
        "<val 中的信息点编码>"
      ]
    }
  ]
}
```

调用处只显式传 object，projectId 默认由公共请求层补入。

| 参数 | 传参说明 |
| --- | --- |
| `projectId` | 项目标识；未显式传入时由 http.ts 默认补入。 |
| `systemId` | 系统标识；项目图场景使用项目ID。 |
| `systemClassCode` | 系统分类；项目图使用 project。 |
| `object` | 批量信息点查询数组，每项含 objectId 和 infoCodes。 |

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[objectId]` | 对象映射键用于逐个对象初始化信息点池；热源看板用 systemId 索引数组。 | [useCommonConfig.js](../../src/views/operationMonitoring/hooks/useCommonConfig.js)、[useHeatEcharts.js](../../src/views/operationMonitoring/hooks/useHeatEcharts.js) |
| `data[objectId][].infoCode` | 作为池键及热源实时参数匹配键。 | [useCommonConfig.js](../../src/views/operationMonitoring/hooks/useCommonConfig.js)、[useHeatEcharts.js](../../src/views/operationMonitoring/hooks/useHeatEcharts.js) |
| `data[objectId][].dataValue` | 模型／系统图状态和值，热源底部实时参数值。 | [useModelAngleScene.js](../../src/views/operationMonitoring/hooks/useModelAngleScene.js)、[useHeatEcharts.js](../../src/views/operationMonitoring/hooks/useHeatEcharts.js) |
| `data[objectId][].unit` | 热源实时参数单位。 | [useHeatEcharts.js](../../src/views/operationMonitoring/hooks/useHeatEcharts.js) |
| `data[objectId][].dataTime`、`data[objectId][].dataIndate` | 过期信息点管理的更新时间和有效期；未提供正有效期或时间时不参与过期管理。 | [monitor.js](../../src/apis/monitor.js)、[iotExpireManager.ts](../../src/utils/iotExpireManager.ts) |

#### withColumns 第一层建议

一级作用对象待确认，不从信息点数组或映射键推导。

API 以对象ID为映射键，数组内容是信息点配置和值。映射键不是可直接指定的对象字段，内部 infoCode/dataValue/unit/dataTime/dataIndate 不用于生成名单。

#### 响应结构和使用边界

本接口原有响应结构：按对象 ID 返回的信息点数组和值及有效期字段

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

对象ID映射及内部信息点数组的消费保留，不把数组字段或映射键当作一级对象列。当前没有足够证据提供新一级列名单。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 单对象配置查询 OneObjectId

接口：`POST /running-monitor/queryInfoCodeConfigByOneObjectId`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 功能模块待确认 | 当前前端未找到封装或调用，不能指定实际使用页面 | 原接口影响清单列入范围，当前前端模块未建立关联 |

#### 当前传参详情

未找到实际调用，不生成传参示例。

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

未找到消费证据，暂不指定一级或内部字段。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

暂无完整字段建议

未确认实际调用及主对象第一层字段，不指定候选列。

#### 响应结构和使用边界

本接口原有响应结构：当前前端未找到调用

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

需先确认后端对应调用链和实际业务入口。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 单对象配置查询 ObjectId

接口：`POST /running-monitor/queryInfoCodeConfigByObjectId`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 功能模块待确认 | 当前前端未找到封装或调用，不能指定实际使用页面 | 原接口影响清单列入范围，当前前端模块未建立关联 |

#### 当前传参详情

未找到实际调用，不生成传参示例。

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段路径从业务响应 data 起计；code/result 等通用成功状态不计入本表。兜底或条件读取在用途列单独说明。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

未找到消费证据，暂不指定一级或内部字段。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

暂无完整字段建议

未确认实际调用及主对象第一层字段，不指定候选列。

#### 响应结构和使用边界

本接口原有响应结构：当前前端未找到调用

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

需先确认后端对应调用链和实际业务入口。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第三阶段 · 系统图

| 接口 | 方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/system/graph/instance/{id}` | GET | 一级作用对象及列集待确认；不从图元 dataObject 推导。 | 一级列待确认 |
| `/system/graph/model/{id}` | GET | 当前未找到调用，不指定候选列。 | 调用待确认 |
| `/systemGraphEditor/listSystemTemplate` | GET | 一级列映射待确认，不沿用子树对象的 id/localName/classCode 推导。 | 一级列待确认 |
| `/systemGraphEditor/listInfoCode` | POST | 基础候选 ['id', 'localName']；完整列集须结合后端对象查询和模板依赖确认。 | 一级字段候选 |

### 系统图实例加载

接口：`GET /system/graph/instance/{id}`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控关系图 /operation-monitor/:majorCode/graph 和 /:majorCode | 页面进入、系统切换、图实例选择或子图跳转后，由 RelationChart 组件调用 SysChartApplication.load，再在库内请求实例。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringMain/SysRelationChart/index.vue)、[useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| 冷源筛选关系图 /filter-system-graph/AC | 加载或切换系统图，经通用 RelationChart 的组件库加载链。 | [index.vue](../../src/views/ACoperationMonitoring/operationMonitoringMain/SysRelationChart/index.vue) |
| 空调冷源 /ACAC | 主关系图和子图切换后加载实例；专用图形组件还有聚合节点和管线流向处理。 | [index.vue](../../src/views/ACAC/left/SysRelationChart/index.vue)、[useChartLoadOption.js](../../src/views/ACAC/components/RelationChart/hooks/useChartLoadOption.js) |
| 通用系统状态感知 /system/:majorCode | 关系图进入、选图或系统／子图切换，经共享 RelationChart 加载。 | [index.vue](../../src/views/System/Left/SysRelationChart/index.vue)、[useChartLoadOption.js](../../src/views/System/shared/RelationChart/hooks/useChartLoadOption.js) |
| 空调热源 /system/ACAH 和光伏 /system/SEEA | 两个页面复用共享关系图；进入或切换图时加载系统图实例。 | [SysRelationChart.vue](../../src/views/System-Heat-Source/Left/SysRelationChart.vue)、[index.vue](../../src/views/SEEA/left/SysRelationChart/index.vue) |
| 空调冷热源 /system/ACAI 和生活给水 /WS | SystemsAndControl 关系图模式复用共享图形组件；切换系统或子图、选择关系图视图时加载。 | [index.vue](../../src/views/ACAI/index.vue)、[index.vue](../../src/views/WaterSupply/index.vue)、[Chart.vue](../../src/views/Common/SystemsAndControl/Chart.vue) |

#### 当前传参详情

实际 GET 路径参数：

```json
{
  "id": "<系统图实例ID>"
}
```

id 拼入 URL；不是设备ID或 systemId。当前没有业务查询参数，也没有请求体。

组件库的加载调用配置：

```json
{
  "id": "<系统图实例ID>",
  "signal": "<AbortSignal>",
  "headers": {
    "runningMonitorType": "<当前监控类型，云端按配置提供>",
    "IPType": "<当前分精度类型>",
    "IPDataStartTime": "<起始时间>",
    "IPDataEndTime": "<结束时间>",
    "removeDefaultIpType": "<命中规则时为 true 字符串>"
  }
}
```

这是 chart.load 配置，不是 GET 请求体。项目、集团和 token 由 registerEnvParams 注册后进入库的请求头；边缘端不传上述云端配置。

| 参数 | 传参说明 |
| --- | --- |
| `id` | 路径字段，来自图实例选择结果，库请求拼入 /system/graph/instance/{id}。 |
| `projectId / groupCode / token` | 环境注册配置，映射为 project-id、group-code、token 请求头，不是 GET 请求体。 |
| `headers` | 云端监控类型、分精度时间范围和规则标记，按当前配置提供。 |
| `signal` | 取消图加载请求的配置。 |
| `withColumns` | 当前路径没有传递；库请求方法未接收此字段，需后端内部配置或扩展 GET 契约及请求透传。 |

GET 使用路径 id，无请求体和业务查询参数。库的 Xsync 用项目／集团／token 请求头；根应用备用封装关闭 mergeParams，所以也不补 projectId 查询参数。

#### 已明确消费的字段

下表记录聚合或图纸内部结构的实际消费，不构成当前主对象一级列证据。先确认 withColumns 实际控制的主对象；不从 spaces、equipment 或图元内部自动生成名单。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `graph.equipmentNodeVos`、`graph.groupVos`、`graph.passByVos`、`graph.areaVos` | 设备、设备组、小附件和区域节点遍历；据对象类型生成信息卡片。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| `node.dataObject.id` | 对象缓存、状态池键和分类订阅；设备组图元 id 缺失时用对象 id 生成 group_ 标识。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js)、[NodeInfo.vue](../../src/components/RelationChart/InfoCardGraphDom/NodeInfo.vue) |
| `node.dataObject.localName`、`node.dataObject.name` | 节点名称优先取 localName，缺失时兜底 name；名称还用于分组、楼层和竖井文字。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js)、[Name.vue](../../src/components/RelationChart/InfoCardGraphDom/Name.vue) |
| `node.dataObject.classCode`、`node.dataObject.objType` | 分类订阅、设备／设备组／空间显示分支和液位样式。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| `node.id`、`node.dataObjectId`、`node.compType` | 图元标识、关联业务对象和 packNode 聚合分支。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js)、[index.vue](../../src/components/RelationChart/index.vue) |
| `node.textMap`、`node.textMap.*.infoDetail`、`node.textMap.*.name` | 文字位置、名称和信息点配置；参数锚点通过 textMap 键组织。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| `node.fixedInfoCodes`、`node.drawerAllInfoCodes`、`node.panelNode.infoCodes` | 收集关联信息点编码并初始化池；数据对象和信息点配置分别保留。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| `node.legendNode.legendIcon.infoValues[].fileUrl`、`node.legendNode.legendIcon.infoValues[].infoValue` | 信息值与图例图标文件映射。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| `node.interactiveConfigVo.canJump`、`node.interactiveConfigVo` | 展示子图跳转入口，并透传配置触发图切换。 | [Name.vue](../../src/components/RelationChart/InfoCardGraphDom/Name.vue)、[useChartLoadOption.js](../../src/views/ACAC/components/RelationChart/hooks/useChartLoadOption.js) |
| `graph.legendScaleRatio`、`graph.fontSize` | 图例缩放和 DOM 名称字号，缺失时使用默认值。 | [useChartLoadOption.js](../../src/components/RelationChart/hooks/useChartLoadOption.js) |
| `graph.frame.size.x`、`graph.frame.size.y`、`graph.frame.absoluteLocation.x`、`graph.frame.absoluteLocation.y` | 组件库读取图幅大小和位置，更新渲染选项。 | [SysChartApplication.js](../../node_modules/@yushu/relation-chart/esm/render/SysChartApplication.js) |
| `graph.lineVos`、`graph.lineNodeVos`、`graph.mainPipeVos`、`area.type` | 组件库区分连线、线节点、母线、立管、楼层和竖井。 | [SysChartApplication.js](../../node_modules/@yushu/relation-chart/esm/render/SysChartApplication.js) |
| `node.absoluteLocation`、`node.absoluteLocation.x`、`node.absoluteLocation.y`、`node.size.x`、`node.size.y` | 组件库修正相对坐标；区域模型读取坐标和尺寸，DOM 状态信息定位。 | [SysChartApplication.js](../../node_modules/@yushu/relation-chart/esm/render/SysChartApplication.js)、[AreaModel.js](../../node_modules/@yushu/relation-chart/esm/render/core/model/AreaModel.js)、[NodeInfo.vue](../../src/components/RelationChart/InfoCardGraphDom/NodeInfo.vue) |
| `line.dataObject.graphCode`、`line.dataObject.relCode`、`line.dataObject.objFrom`、`line.dataObject.objTo` | 冷源管线流向逻辑读取关系图编码、关系类型和关联对象端点；这些是关系数据，不默认当作普通对象列。 | [useLineFlow.js](../../src/views/ACAC/components/RelationChart/hooks/useLineFlow.js) |

#### withColumns 第一层建议

一级作用对象及列集待确认；不从图元 dataObject 推导。

现有消费发生在图元、dataObject、textMap、图例、交互配置和布局中；图纸 fontSize/legendScaleRatio 是渲染配置。不能把这些结构内容合并为主对象一级列。

#### 响应结构和使用边界

本接口原有响应结构：图纸设备、分组、区域、连线、位置、尺寸、文字、图例、交互配置和信息点结构。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

当前请求仍由 @yushu/relation-chart 内部 GET 加载，路径是图实例ID。图元和 dataObject 内的消费不能自动说明主对象一级列。库请求不会透传新增 withColumns，GET 也不增加 JSON 请求体；先确认控制对象与参数契约。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 联动模型查询

接口：`GET /system/graph/model/{id}`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 联动模型功能模块和页面入口待确认 | 原接口影响清单列入该路径，但根应用、各子应用和当前关系图组件库未找到调用；不能套用实例图的页面与字段。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

未找到实际调用，不生成传参示例。

根应用默认补入 projectId；signal/cancelToken 属于请求配置。

#### 已明确消费的字段

字段按前端实际读取记录；兜底、条件分支和前端派生字段分别说明，不把图元配置混同为对象原始列。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

未找到消费证据，暂不指定一级或内部字段。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

当前未找到调用，不指定候选列。

未确认实际调用及主对象第一层字段，不指定候选列。

#### 响应结构和使用边界

本接口原有响应结构：响应结构和实际消费待确认。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

当前关系图组件库已确认加载的是 /system/graph/instance/{id}，未发现 /system/graph/model/{id}。

方法与路径来自原接口清单；具体 id 含义、查询参数、返回体和 withColumns 列集均须先确认真实调用链。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 系统图编辑器模板树

接口：`GET /systemGraphEditor/listSystemTemplate`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| meoi-aim-rcrm-web 系统图编辑器 /relationchart-editor | 页面 onMounted 查询左侧系统模板树；转换树后默认选择第一个叶节点，驱动后续副本图纸加载。 | [index.js](../../meoi-aim-rcrm-web/src/router/routes/index.js)、[useLeftTreeData.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useLeftTreeData.js)、[Left.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/Left.vue) |

#### 当前传参详情

当前 GET 查询参数：

```json
{}
```

listSystemTemplate() 不接收业务参数；Xsync 默认 params={}，没有 GET 请求体。

| 参数 | 传参说明 |
| --- | --- |
| `业务查询参数` | 当前为空；listSystemTemplate() 无形参，Xsync 使用默认 params={}。 |
| `公共请求头` | 项目与集团取子应用 store，token 取认证工具；无需新增 body.projectId。 |
| `withColumns` | 当前未发送；须先确认 GET 契约并修改封装才能从前端补传。 |

legacy Xsync：GET 查询为空；公共 project-id/group-code/token/accept-language 写请求头，不合并进 GET 查询或 JSON 请求体。

#### 已明确消费的字段

根层节点 code/name/updateFlag 列为一级消费；children 及叶节点 systemGraphCode/graphName 归为子结构。列名映射未确认，不据叶节点补列。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `node.code` | 转换为树节点 id；根节点 code 派生 classCode，子节点继承该分类；作为后续 systemObjectId。 | [useLeftTreeData.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useLeftTreeData.js)、[useRelationChartData.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useRelationChartData.js) |
| `node.name` | 模板树名称和名称编辑显示。 | [Left.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/Left.vue) |
| `node.updateFlag` | 树节点更新标记和 Header 更新按钮判断，清理后回填。 | [Left.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/Left.vue)、[Header.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/Header.vue) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `node.children` | 递归树转换、判断叶节点、默认选中首个叶节点。 | [useLeftTreeData.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useLeftTreeData.js)、[Left.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/Left.vue) |
| `node.systemGraphCode` | 后续副本列表和初始化图纸使用的 graphTypeCode。 | [useRelationChartData.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useRelationChartData.js)、[PopoverName.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/common/PopoverName.vue) |
| `node.graphName` | 选中模板后作为信息点查询的 imageOrProductName。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |

#### withColumns 第一层建议

一级列映射待确认，不沿用子树对象的 id/localName/classCode 推导。

根层直接消费 code/name/updateFlag，但尚未建立它们与当前 BDTP 主对象一级列的映射。children 叶节点中的 systemGraphCode/graphName 仍有消费，不属于本次递归补列范围。

#### 响应结构和使用边界

本接口原有响应结构：系统模板树及 code、name、children、systemGraphCode、graphName、updateFlag。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

使用 legacy Xsync 的无业务参数 GET。根节点 code 用于派生 classCode，叶 code 用于 systemObjectId；不可统一换成 id。children 内的模板字段消费只作参考。若开放一级列筛选，要先确认一级列映射并改封装。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 系统图编辑器绑定信息点

接口：`POST /systemGraphEditor/listInfoCode`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| meoi-aim-rcrm-web 系统图编辑器 /relationchart-editor | 细节调整侧栏：选择单个设备、设备组或多选图元后，提取 dataObjectId 查询绑定点；变更选中设备时刷新。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js)、[DetailAdjustment.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/DetailAdjustment.vue) |
| 系统图编辑器 添加系统信息点 | 点击添加系统信息点时，用 graphHeaderData.systemObjectId 查询该系统绑定信息点，再供图上配置选择。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js)、[index.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/InformationPoint/index.vue) |

#### 当前传参详情

设备／设备组／多选图元：

```json
{
  "objectIdList": [
    "<当前选择图元的 dataObjectId>"
  ],
  "imageOrProductName": "<currentTemplateObject.graphName>"
}
```

设备组选择会先整理成员和选择项；完成后以当前模型的 dataObjectId 数组发起请求，另传取消请求 signal。

添加系统信息点：

```json
{
  "objectIdList": [
    "<graphHeaderData.systemObjectId>"
  ],
  "imageOrProductName": "<currentTemplateObject.graphName>"
}
```

系统信息点按钮使用相同结构，查询对象改为系统ID。

| 参数 | 传参说明 |
| --- | --- |
| `objectIdList` | 从当前选中模型的 dataObjectId 提取并过滤空值；系统信息点场景为 systemObjectId。 |
| `imageOrProductName` | 当前选中模板的 graphName。 |
| `signal` | 取消请求配置，作为 API 第二个参数传递，不写入请求体。 |
| `withColumns` | 当前未发送；id/localName 只是基础候选，绑定信息点配置仍按原接口逻辑返回，不由一级列筛选。 |

legacy Xsync：JSON 请求体按 params 发送；project-id/group-code/token/accept-language 只补到请求头，signal 属于请求配置。

#### 已明确消费的字段

info 表示 data[].infoCodeList 中的原始信息点。localId/localName 会由父对象复制到信息点；下游 disabled 等状态为前端派生。 本次只以主对象第一层消费作为候选依据；内部结构单独列作参考。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id`、`data[].localName` | 给每个信息点派生 localId/localName，用于对象关联、已配置判断和多设备信息点合并。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].infoCodeList` | 过滤空项、遍历所有绑定信息点；newInfoCodeList 是前端生成。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |
| `info.id`、`info.infoCode` | 去重、跨对象公共信息点提取、选择判断及保存配置的编码。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |
| `info.parameterType` | 区分运行参数和标记，决定参数／标签列表与选择行为。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js)、[PointItem.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/InformationPoint/PointItem.vue) |
| `info.aliasName`、`info.name` | 参数名称展示和模糊搜索，aliasName 优先。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js)、[PointItem.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/InformationPoint/PointItem.vue) |
| `info.importanceLevel` | 有等级的参数优先展示，其他参数通过“更多参数”展开。 | [index.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/InformationPoint/index.vue) |
| `info.infoCodeName` | 标签名称兜底；部分小附件 passByName 项由前端生成，不是接口新增字段。 | [PointItem.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/InformationPoint/PointItem.vue) |
| `info.dataSource`、`info.dataSource[].name`、`info.dataSource[].aliasName` | 标签枚举名称展示，以及添加标签时的名称拼接。 | [PointItem.vue](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/SidebarOperation/InformationPoint/PointItem.vue)、[useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |
| `info.dataValue`、`info.ipValue` | 添加标签时优先使用数据值；关联信息点匹配时读取 ipValue；多对象参数配置保留 ipValue。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |
| `info.linkCodes`、`info.linkCodes[].infoCode` | 关联信息点匹配、标签配置透传和关联值兜底。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |
| `info.unit` | 多设备信息点卡片组装时保留单位。 | [useAdjustment.js](../../meoi-aim-rcrm-web/src/views/RelationChartEditor/hooks/useAdjustment.js) |

#### withColumns 第一层建议

基础候选 ['id', 'localName']；完整列集须结合后端对象查询和模板依赖确认。

仅主对象一级 id/localName；不包含 infoCodeList 内的任何字段。

```js
withColumns: [
  "id",
  "localName"
]
```

#### 响应结构和使用边界

本接口原有响应结构：对象 id/localName、infoCodeList 及参数分类、名称、等级、枚举、值、关联编码与单位。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

嵌套结构仍按原接口逻辑返回和消费；“不由 withColumns 控制”不表示这些字段可以删除，也不表示前端没有使用。

data[] 主对象的 id/localName 为一级字段候选。infoCodeList 内的编码、名称、分类、等级、枚举、值、单位及 linkCodes 不追加到 withColumns。localId/disabled/newInfoCodeList/passByName 等派生数据继续由前端处理。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第四阶段 · 策略干预

| 接口 | 方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/strategyIntervention/chillerStrategy/listRunningStrategy` | POST | 主对象一级作用范围及列名待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/strategyIntervention/lastFreezePumpGroup/listRunningStrategy` | POST | 主对象标识与名称映射确认后，一级候选 id/localName。 | 一级字段候选 |
| `/hotColdStationStrategyIntervention/listRunningStrategy` | POST | 主对象一级作用范围及列名待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/strategyIntervention/chillerStrategy/queryByParam` | POST | 主对象一级作用范围及列名待确认，不生成可复制字段数组。 | 调用待确认 |
| `/autoMatic/dataAutomatic` | GET | 主对象一级作用范围及列名待确认，不生成可复制字段数组。 | 调用待确认 |

### 冷机运行策略

接口：`POST /strategyIntervention/chillerStrategy/listRunningStrategy`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控冷源控制台 /AC、/operation-monitor/:majorCode/graph；冷源筛选页 /filter-system-graph/AC | 进入控制区或切换系统时初始化；ColdSource 分支同时刷新冷机与末级泵组策略，运行页签切换、SYSTEM_DATE_CHANGE、刷新回调及 10 秒轮询也会触发。是否展示取决于系统类型和控制台分支。 | [index.vue](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/index.vue)、[useControlMain.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useControlMain.js)、[useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js)、[useColdData.js](../../src/views/ACoperationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |
| AI 策略计算概况 /AI | 最新策略计算概况有 startTime 后，查询当时系统开关状态；_getSystemRunningState 的非 ACAC 分支调用此接口，ACAC 分支使用其他控制台接口。 | [useStaticData.js](../../src/views/AI/hooks/useStaticData.js)、[routes.js](../../src/router/routes.js) |

#### 当前传参详情

传统冷源控制台：

```json
{
  "acccSystemId": "<当前系统ID>",
  "systemType": "<CLASSCODE()：ACCC 或 ACCI>",
  "beginDateTime": "<昨日零点 YYYY-MM-DD 00:00:00>",
  "endDateTime": "<后天零点 YYYY-MM-DD 00:00:00>"
}
```

chilllistRunningStrategy(systemId,空字符串,hasError) 重建请求体；项目ID由公共层合并。

AI 策略计算概况的非 ACAC 分支：

```json
{
  "projectId": "<base.projectId>",
  "acccSystemId": "<currentSystemId>",
  "beginDateTime": "<本次策略计算 startTime>",
  "endDateTime": "<相同 startTime>"
}
```

getACCCSystemRunning 透传请求体，当前调用没有 systemType；服务前缀使用 INTERFACE_PREFIX_MEOS。

| 参数 | 传参说明 |
| --- | --- |
| `acccSystemId` | 当前系统ID；监控封装将 systemId 入参写入这个键。 |
| `systemType` | 冷机和末级泵组监控封装使用 systemType \|\| CLASSCODE()，按 store 返回 ACCC 或 ACCI。 |
| `beginDateTime / endDateTime` | 监控封装默认昨日零点到后天零点，格式 YYYY-MM-DD 00:00:00；AI 调用使用同一个策略计算开始时间。 |
| `projectId` | 根应用 http.ts 默认合并；AI 调用还显式传当前项目ID。 |
| `hasError` | 封装入参，写请求配置 autoHandleError，不是请求体字段。 |

根应用 http.ts 默认补入 body.projectId 和公共请求头。hasError 控制 autoHandleError，不写请求体；边缘端监控封装选择 INTERFACE_PREFIX_MEOS_DTP，云端选择 INTERFACE_PREFIX_MEOS。当前未传 withColumns。

#### 已明确消费的字段

data 或 data[] 表示策略响应记录。一级表记录直接消费；内部计划和映射另列参考。响应 DTO 一级字段也必须确认是否对应 BDTP 主对象原始列，不能直接照搬。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.runStatus` | 控制台 setObj 判断 OPEN；AI 非 ACAC 分支根据 OPEN/CLOSE 生成 IsSystemOpen。IsSystemOpen 为前端派生值。 | [hookUtils.ts](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js)、[useStaticData.js](../../src/views/AI/hooks/useStaticData.js) |
| `data.openDateTime`、`data.closeDateTime` | 开关时间说明；openDateTime 在 setObj 中格式化为前端变量 startDateTime，不是接口返回 startDateTime 字段。 | [hookUtils.ts](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.runningPlan.chillerLNum.settingValue`、`data.runningPlan.chillerLNum.actualValue`、`data.runningPlan.chillerSNum.settingValue`、`data.runningPlan.chillerSNum.actualValue` | 大／小冷机的设定和实际开启台数；显示分支由另一台数接口的配置决定。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |
| `data.runningPlan.autoSetChillerNum`、`data.runningPlan.feedbackChillerNum` | 透传到冷机台数控制项，属于内部计划配置。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |
| `data.runningPlan.chillWaterOutTempSet.settingValue`、`data.runningPlan.chillWaterOutTempSet.actualValue` | 冷机出水温度设定值与实际值。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js)、[hookUtils.ts](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts) |
| `data.runningPlan.chillWaterDetaSetType`、`data.runningPlan.chillWaterDetaSetUnit`、`data.runningPlan.chillWaterDetaSet.settingValue`、`data.runningPlan.chillWaterDetaSet.actualValue` | 冷冻侧温差／压差配置类型、单位、设定和实际值，存在对应类型时显示。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |
| `data.fieldNameAndRunningType.openClose`、`data.fieldNameAndRunningType.chillerNum`、`data.fieldNameAndRunningType.chillWaterOutTempSet`、`data.fieldNameAndRunningType.chillWaterDetaSet` | 判断各控制项的策略来源／AI 标记。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |
| `data.fieldNameAndInterveneEndTime.chillerNum`、`data.fieldNameAndInterveneEndTime.chillWaterOutTempSet`、`data.fieldNameAndInterveneEndTime.chillWaterDetaSet` | 控制项干预时间格式化。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |
| `data.openCloseTimes` | 透传开关时间列表给控制项；本次不为列表内部字段制定查询列。 | [useColdData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdData.js) |

#### withColumns 第一层建议

主对象一级作用范围及列名待确认，不生成可复制字段数组。

候选只针对主对象第一层，策略 DTO 的内部计划、控制来源、时间映射和信息点值不递归补列。

#### 响应结构和使用边界

原有响应结构：一级运行状态和开关时间；冷机台数、出水温度、温差／压差计划与干预信息。

内部计划、控制类型、时间映射与点位值按原接口逻辑返回。withColumns 不递归筛选其中的属性，未确认的 DTO 字段映射不作为补列依据。

直接消费的 runStatus/openDateTime/closeDateTime 是运行策略 DTO 字段，尚未建立它们与本次 BDTP 查询主对象原始一级列的对应关系，不直接推荐这些名称。

runningPlan、字段来源／干预时间映射和开关时间表只作消费参考，不因其内部的 settingValue、actualValue 或参数名扩展 withColumns。冷机总台数、壳配置等来自其他接口，不能混入当前已消费字段。

监控封装重建参数，若确认开放一级列参数，必须同步改封装；AI 封装虽然透传参数，也需确认后端接收。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 末级冷冻泵组运行策略

接口：`POST /strategyIntervention/lastFreezePumpGroup/listRunningStrategy`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控冷源控制台 /AC、/operation-monitor/:majorCode/graph；冷源筛选页 /filter-system-graph/AC | 末级泵组控制页签；进入控制区或切换系统时初始化；ColdSource 分支同时刷新冷机与末级泵组策略，运行页签切换、SYSTEM_DATE_CHANGE、刷新回调及 10 秒轮询也会触发。是否展示取决于系统类型和控制台分支。 | [useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js)、[useControlMain.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useControlMain.js)、[useFinalPumpData.js](../../src/views/ACoperationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js) |

#### 当前传参详情

末级泵组运行控制：

```json
{
  "acccSystemId": "<当前系统ID>",
  "systemType": "<CLASSCODE()：ACCC 或 ACCI>",
  "beginDateTime": "<昨日零点 YYYY-MM-DD 00:00:00>",
  "endDateTime": "<后天零点 YYYY-MM-DD 00:00:00>"
}
```

loadRunningStrategyWithHandling → systemDiagram.listRunningStrategy；策略返回后先写池，再构建列表。

| 参数 | 传参说明 |
| --- | --- |
| `acccSystemId` | 当前系统ID；监控封装将 systemId 入参写入这个键。 |
| `systemType` | 冷机和末级泵组监控封装使用 systemType \|\| CLASSCODE()，按 store 返回 ACCC 或 ACCI。 |
| `beginDateTime / endDateTime` | 监控封装默认昨日零点到后天零点，格式 YYYY-MM-DD 00:00:00；AI 调用使用同一个策略计算开始时间。 |
| `projectId` | 根应用 http.ts 默认合并；AI 调用还显式传当前项目ID。 |
| `hasError` | 封装入参，写请求配置 autoHandleError，不是请求体字段。 |

根应用 http.ts 默认补入 body.projectId 和公共请求头。hasError 控制 autoHandleError，不写请求体；边缘端监控封装选择 INTERFACE_PREFIX_MEOS_DTP，云端选择 INTERFACE_PREFIX_MEOS。当前未传 withColumns。

#### 已明确消费的字段

data 或 data[] 表示策略响应记录。一级表记录直接消费；内部计划和映射另列参考。响应 DTO 一级字段也必须确认是否对应 BDTP 主对象原始列，不能直接照搬。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].objectId` | 作为泵组列表ID、控制项对象ID和全局池键。 | [useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js)、[dataDockHandling.js](../../src/hooks/dataDockHandling.js) |
| `data[].objectLocalName` | 泵组标题和开关控制弹窗名称。 | [useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js) |
| `data[].runStatus` | 初始化转换 OPEN 为 enableCtrl=1、其他状态为 0；空值保持 null。界面后续从全局池读取开关值。 | [dataDockHandling.js](../../src/hooks/dataDockHandling.js) |
| `data[].openDateTime`、`data[].closeDateTime` | 开关时间说明，openDateTime 格式化生成 startDateTime 变量。 | [hookUtils.ts](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].runningPlan.branchDetaSetType`、`data[].runningPlan.branchDetaSetUnit` | 泵组调控编码、参数名称和单位。 | [useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js)、[dataDockHandling.js](../../src/hooks/dataDockHandling.js) |
| `data[].runningPlan.branchDetaSet.settingValue`、`data[].runningPlan.branchDetaSet.actualValue` | 设定和实际值初始化写池；界面运行时从池读取，页面保留策略结构。 | [dataDockHandling.js](../../src/hooks/dataDockHandling.js)、[useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js) |
| `data[].fieldNameAndRunningType.openClose`、`data[].fieldNameAndRunningType.branchDetaSet` | 开关与调控参数的策略来源／AI 标记。 | [useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js) |
| `data[].fieldNameAndInterveneEndTime.branchDetaSet` | 调控设定值的时间初始化进入全局池。 | [dataDockHandling.js](../../src/hooks/dataDockHandling.js) |
| `data[].openCloseTimes` | 开关时间列表透传到泵组控制项。 | [useFinalPumpData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useFinalPumpData.js) |

#### withColumns 第一层建议

主对象标识与名称映射确认后，一级候选 id/localName。

只按 objectId/objectLocalName 的一级身份用途对齐 id/localName；runStatus、运行计划和干预信息不据此扩展。

```js
withColumns: [
  "id",
  "localName"
]
```

#### 响应结构和使用边界

原有响应结构：泵组一级对象标识、名称、状态和开关时间；内部调控计划和值及策略来源。

内部计划、控制类型、时间映射与点位值按原接口逻辑返回。withColumns 不递归筛选其中的属性，未确认的 DTO 字段映射不作为补列依据。

仅依据主对象标识和名称，映射确认后的一级候选为 id/localName；不能直接把 DTO 列名 objectId/objectLocalName 当成原始列名。runStatus 与开关时间是否属于可选原始列未确认，因此不追加。

内部 branchDetaSet、fieldNameAndRunningType、fieldNameAndInterveneEndTime 与 openCloseTimes 保留原有逻辑，不递归补列。infoCodes、components、options 和界面 name 等控制项由前端构建，不是新增对象查询列。

strategic.ts 中另有透传 listRunningStrategy 封装，未找到该导出函数的页面调用。时间表页面使用固定时间策略接口，不能据模块名称把它们归为当前运行策略调用。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷热源实时需求运行计划

接口：`POST /hotColdStationStrategyIntervention/listRunningStrategy`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统冷热源运行控制台 /ACCI、/operation-monitor/:majorCode/graph | ColdHotControl 分支进入、切换系统、刷新回调、SYSTEM_DATE_CHANGE 和 10 秒轮询触发。两套监控目录都有对应源码，是否展示按系统类型分支决定。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js)、[useControlMain.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useControlMain.js)、[useColdHotData.js](../../src/views/ACoperationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |

#### 当前传参详情

当前监控调用的序列化推导：

```json
{
  "systemId": "<当前系统ID>",
  "beginDateTime": "<昨日零点 YYYY-MM-DD 00:00:00>",
  "endDateTime": "<后天零点 YYYY-MM-DD 00:00:00>"
}
```

实际调用 coldHotListRunningStrategy(systemId,空字符串,hasError)。systemDiagram.ts 的兜底为 CLASSCODE 函数引用，按默认 JSON 序列化会省略 systemType；这是静态推导，未抓取运行时请求。若调用方显式传字符串，则会发送该字段。

| 参数 | 传参说明 |
| --- | --- |
| `systemId` | 当前系统ID；与冷机／泵组接口的 acccSystemId 键不同。 |
| `systemType` | 调用方传有效字符串时发送；当前调用传空字符串，兜底是 CLASSCODE 函数引用，默认 JSON 序列化省略。 |
| `beginDateTime / endDateTime` | 监控封装默认昨日零点到后天零点，项目时区取 getDayjsTz。 |
| `hasError` | 请求配置 autoHandleError，非请求体字段。 |
| `projectId` | 由根应用请求层默认合并。 |

根应用 http.ts 默认补入 body.projectId 和公共请求头。hasError 控制 autoHandleError，不写请求体；边缘端监控封装选择 INTERFACE_PREFIX_MEOS_DTP，云端选择 INTERFACE_PREFIX_MEOS。当前未传 withColumns。

#### 已明确消费的字段

data 或 data[] 表示策略响应记录。一级表记录直接消费；内部计划和映射另列参考。响应 DTO 一级字段也必须确认是否对应 BDTP 主对象原始列，不能直接照搬。

##### 主对象第一层已消费字段

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.runStatus` | 实时计划开关状态，setObj 按 OPEN 转成布尔值供开关／台数控制项显示。 | [hookUtils.ts](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |
| `data.openDateTime`、`data.closeDateTime` | 显示计划开关时间；openDateTime 生成 startDateTime，closeDateTime 生成关闭时间文本。 | [hookUtils.ts](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |

##### 嵌套或关联结构消费 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.runningPlan.chillerLNum.settingValue`、`data.runningPlan.chillerLNum.actualValue` | 主机开启台数的设定和实际值。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |
| `data.runningPlan[outTempFieldName].settingValue`、`data.runningPlan[outTempFieldName].actualValue` | 冷模式使用 chillWaterOutTempSet，其他模式使用 heatWaterSupplyTempSet；今日模式由另一个接口返回。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |
| `data.runningPlan.chillWaterDetaSetType`、`data.runningPlan.chillWaterDetaSetUnit`、`data.runningPlan.chillWaterDetaTempSet.settingValue`、`data.runningPlan.chillWaterDetaTempSet.actualValue` | 可选的温差／压差调控项、单位、设定和实际值；存在类型时才构建。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |
| `data.fieldNameAndRunningType.openClose`、`data.fieldNameAndRunningType.chillerLNum`、`data.fieldNameAndRunningType.chillWaterOutTempSet`、`data.fieldNameAndRunningType.chillWaterDetaTempSet` | 源码当前用于各控制项策略来源／AI 标记的键。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |
| `data.fieldNameAndInterveneEndTime.chillerLNum`、`data.fieldNameAndInterveneEndTime[outTempFieldName]`、`data.fieldNameAndInterveneEndTime.chillWaterDetaTempSet` | 主机台数、出水温度和温差调控的干预时间。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |
| `data.openCloseTimes[].runStatus`、`data.openCloseTimes[].dateTime` | 筛选未来 CLOSE 记录，取最后时间生成预计关闭说明；整个列表还透传到控制项。 | [useColdHotData.js](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js) |

#### withColumns 第一层建议

主对象一级作用范围及列名待确认，不生成可复制字段数组。

候选只针对主对象第一层，策略 DTO 的内部计划、控制来源、时间映射和信息点值不递归补列。

#### 响应结构和使用边界

原有响应结构：一级开关状态和时间；内部主机台数、供水温度、温差调控计划及策略来源。

内部计划、控制类型、时间映射与点位值按原接口逻辑返回。withColumns 不递归筛选其中的属性，未确认的 DTO 字段映射不作为补列依据。

一级 runStatus/openDateTime/closeDateTime 是实时计划响应字段，未确认与 BDTP 主对象一级原始列的对应，不直接补入。runningPlan 与类型／时间映射、开关列表内部都只作消费参考。

当前 systemDiagram.ts 导入的 CLASSCODE 是函数，但封装使用 systemType || CLASSCODE，没有调用；消费侧传空字符串。不能把示例写成已确定发送 ACCI，实际网络结果仍需确认。此处仅记录，未改业务代码。

hotColdStationStrategyIntervention.ts 另有同路径 chilllistRunningStrategy，使用常量 ACCI 兜底，但未找到该导出函数的实际调用，不将其视作当前控制台实现。

今日运行模式、模式到期时间与参数上下限分别来自其他接口；不计作本接口返回字段。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 冷机固定时刻策略查询

接口：`POST /strategyIntervention/chillerStrategy/queryByParam`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 冷机算法固定时间策略（原清单说明），具体功能模块及入口待确认 | 当前没有建立前端入口、触发操作和响应消费链，不按接口名称推定页面。 | [strategic.ts](../../src/apis/strategic.ts)、[接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

未找到实际调用，不生成传参示例。

当前不能确认真实传参。

#### 已明确消费的字段

data 或 data[] 表示策略响应记录。一级表记录直接消费；内部计划和映射另列参考。响应 DTO 一级字段也必须确认是否对应 BDTP 主对象原始列，不能直接照搬。

未找到消费证据，暂不指定一级或内部字段。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

主对象一级作用范围及列名待确认，不生成可复制字段数组。

未确认主对象第一层作用范围，不从其他策略接口借用列集。

#### 响应结构和使用边界

原有响应结构：算法使用接口说明来自原清单，前端使用位置和响应字段待确认。

内部计划、控制类型、时间映射与点位值按原接口逻辑返回。withColumns 不递归筛选其中的属性，未确认的 DTO 字段映射不作为补列依据。

strategic.ts 存在 queryByParam(params:any) 封装，以 INTERFACE_PREFIX_MEOS_DTP 为前缀并原样发送 params，但未找到实际调用，因此不虚构 acccSystemId、日期或策略类型字段。

原接口清单标注 SaaS／算法使用，前端封装的服务前缀与真实运行端仍需确认。/strategicinterventions 和冷热源时间表的现有调用使用其他固定策略接口，不能据同一业务名称归到此路径。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 自动模式缓存处理

接口：`GET /autoMatic/dataAutomatic`。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 边缘端自动模式缓存处理（原清单说明），具体页面入口待确认 | 当前没有建立前端入口、触发操作和响应消费链，不按接口名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

未找到实际调用，不生成传参示例。

当前不能确认真实传参。

#### 已明确消费的字段

data 或 data[] 表示策略响应记录。一级表记录直接消费；内部计划和映射另列参考。响应 DTO 一级字段也必须确认是否对应 BDTP 主对象原始列，不能直接照搬。

未找到消费证据，暂不指定一级或内部字段。

##### 主对象第一层已消费字段

未建立此层级的直接消费记录。

##### 嵌套或关联结构消费 不用于 withColumns 补列

未建立此层级的直接消费记录。

#### withColumns 第一层建议

主对象一级作用范围及列名待确认，不生成可复制字段数组。

未确认主对象第一层作用范围，不从其他策略接口借用列集。

#### 响应结构和使用边界

原有响应结构：原清单描述为按系统／末级泵组处理 Redis 自动模式，前端入口和响应待确认。

内部计划、控制类型、时间映射与点位值按原接口逻辑返回。withColumns 不递归筛选其中的属性，未确认的 DTO 字段映射不作为补列依据。

当前根应用和各子应用未找到 dataAutomatic 封装或调用。原清单的方法和路径可记录，但不能据名称推断 query 参数、对象ID键或返回体。

原清单描述涉及自动模式缓存处理，应先确认真实后端行为和调用链；本次只整理资料，不发起该 GET 请求。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第五阶段 · 异常事件和风险事件

| 接口 | 方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/abnormalEvent/getAbnormalDataListDivideSystem` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/meoi-aim-server/queryRiskEventList` | POST | 主对象第一层及消费字段待确认，不生成可复制字段数组。 | 调用待确认 |

### 按系统划分查询异常事件

接口：`POST /abnormalEvent/getAbnormalDataListDivideSystem`。

电梯、客流统计和停车场右侧异常事件列表；按项目／楼层范围查询，持续一分钟轮询。原清单标注为双端接口。

当前状态：一级列待确认；当前业务调用未传 withColumns；已确认三个页面调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 电梯监控 `/elevator-system` → 右侧面板 → 异常事件页签 | 面板初始化立即查询；项目／楼层范围变化重新查询并重置轮询；每 60 秒刷新。切换页签只控制 v-show，查询在页签隐藏时仍执行。列表长度生成异常徽标；卡片分组、排序、悬浮展开和点击查看异常详情。 | [电梯右侧面板](../../src/views/elevatorSystem/RightSignboard/index.vue)、[电梯接口封装](../../src/apis/elevatorSystem.js)、[一分钟轮询及响应读取](../../src/views/Common/AbnormalListPlus/useAbnormalData.js)、[页面路由](../../src/router/routes.js) |
| 客流统计 `/passenger-flow-statistics` → 右侧异常事件列表 | 初始化、项目／楼层参数变化及每 60 秒刷新；当前页签容器已注释，异常列表直接挂载。首次列表变化时根据有无数据展开／收起右侧面板；支持异常分组、排序、卡片悬浮和详情跳转。 | [客流统计右侧面板](../../src/views/passenger-flow-statistics/right-side-bar/index.vue)、[客流接口封装（停车场共用）](../../src/apis/PassengerFlowStatistics.js)、[一分钟轮询及响应读取](../../src/views/Common/AbnormalListPlus/useAbnormalData.js)、[页面路由](../../src/router/routes.js) |
| 停车场 `/parking-lot` → 右侧面板 → 异常事件页签 | 初始化、项目／楼层参数变化及每 60 秒刷新；页签隐藏不停止查询。total-amount-change 的列表条数更新异常徽标；支持异常分组、排序、卡片悬浮和详情跳转。实际复用 PassengerFlowStatistics.getAbnormalList。 | [停车场右侧面板](../../src/views/parking-lot/right-side-bar/index.vue)、[客流接口封装（停车场共用）](../../src/apis/PassengerFlowStatistics.js)、[停车场监控类型注入](../../src/views/parking-lot/hooks/useParkingCommon.js)、[一分钟轮询及响应读取](../../src/views/Common/AbnormalListPlus/useAbnormalData.js)、[页面路由](../../src/router/routes.js) |

#### 当前传参详情

电梯：项目范围（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>",
  "instanceId": "<当前项目ID>",
  "instanceType": "PROJECT",
  "runningMonitorType": "ELEVATOR"
}
```

项目视图以 projectId 作为 instanceId；依据：[电梯右侧面板](../../src/views/elevatorSystem/RightSignboard/index.vue)。

电梯：楼层范围（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>",
  "instanceId": "<currentFloorObj.value.id>",
  "instanceType": "FLOOR",
  "runningMonitorType": "ELEVATOR"
}
```

楼层视图以 currentFloorObj.value.id 作为 instanceId；依据：[电梯右侧面板](../../src/views/elevatorSystem/RightSignboard/index.vue)。

客流统计：项目范围（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>",
  "instanceId": "<当前项目ID>",
  "instanceType": "PROJECT",
  "runningMonitorType": "PASSENGER_FLOW"
}
```

项目视图以 projectId 作为 instanceId；依据：[客流统计右侧面板](../../src/views/passenger-flow-statistics/right-side-bar/index.vue)。

客流统计：楼层范围（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>",
  "instanceId": "<currentFloorObj.value.floorId>",
  "instanceType": "FLOOR",
  "runningMonitorType": "PASSENGER_FLOW"
}
```

楼层视图以 currentFloorObj.value.floorId 作为 instanceId；依据：[客流统计右侧面板](../../src/views/passenger-flow-statistics/right-side-bar/index.vue)。源码仅检查 currentFloorObj.value 是否存在，再读取 floorId。

停车场：项目范围（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>",
  "instanceId": "<当前项目ID>",
  "instanceType": "PROJECT",
  "runningMonitorType": "PARKING"
}
```

项目视图以 projectId 作为 instanceId；依据：[停车场右侧面板](../../src/views/parking-lot/right-side-bar/index.vue)、[停车场监控类型注入](../../src/views/parking-lot/hooks/useParkingCommon.js)。runningMonitorType 注入来源为普通字符串 PARKING。

停车场：楼层范围（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>",
  "instanceId": "<currentFloorObj.value.floorId>",
  "instanceType": "FLOOR",
  "runningMonitorType": "PARKING"
}
```

楼层视图以 currentFloorObj.value.floorId 作为 instanceId；依据：[停车场右侧面板](../../src/views/parking-lot/right-side-bar/index.vue)、[停车场监控类型注入](../../src/views/parking-lot/hooks/useParkingCommon.js)。runningMonitorType 注入来源为普通字符串 PARKING。

| 参数 | 传参说明 |
| --- | --- |
| `projectId` | 当前项目ID，三处页面均显式传递；根应用 http.ts 公共层默认合并项目参数。 |
| `instanceId` | 项目范围为 projectId；电梯楼层取 currentFloorObj.value.id；客流与停车场楼层取 currentFloorObj.value.floorId。 |
| `instanceType` | PROJECT／FLOOR，随当前实例范围切换。 |
| `runningMonitorType` | 电梯 ELEVATOR；客流 PASSENGER_FLOW；停车场注入的普通字符串 PARKING。 |
| `withColumns` | 当前未传。接口封装透传 postData；业务端是否支持并继续传至主对象查询待确认，不在当前示例中虚构列集。 |

请求地址为 INTERFACE_PREFIX_MEOS + 当前路径，根应用 http.ts 处理公共参数和请求头。六个示例对应三个页面的项目／楼层分支。依据：[电梯接口封装](../../src/apis/elevatorSystem.js)、[客流接口封装（停车场共用）](../../src/apis/PassengerFlowStatistics.js)、[公共请求层](../../src/utils/http.ts)。

#### 已明确消费的字段

这里的 data[] 是异常事件 DTO。第一层消费表记录事件自身属性，尚不能确认这些属性与内部 listObject 主对象第一层列的对应关系。HTTP 外壳 code/data/total 和前端生成的分组、加载时间均不作为 withColumns 对象列。

##### 事件响应第一层已消费字段 · 主对象列映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].solveProcess` | 按 FIND_EXCEPTION／SOLVING 分为“未响应／排查处理中”；其他状态归入 Solved，但当前返回的展示组只含前两组。 | [分组和排序](../../src/views/Common/AbnormalListPlus/useAbnormalGroup.js) |
| `data[].importanceDegree` | 异常等级标签及标签颜色、悬浮样式；按等级排序时决定优先级。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js)、[分组和排序](../../src/views/Common/AbnormalListPlus/useAbnormalGroup.js)、[严重程度枚举](../../src/views/Common/AbnormalListPlus/config.js) |
| `data[].exceptionStartTime` | 按异常开始时间降序排序；展示发生时间并结合本地当前时间计算持续时长。 | [分组和排序](../../src/views/Common/AbnormalListPlus/useAbnormalGroup.js)、[持续时长组件](../../src/views/Common/AbnormalListPlus/widget/widget-duration.vue) |
| `data[].duration` | 缺少可用于计算的当前时间／开始时间时，作为持续时长分钟数的兜底。 | [持续时长组件](../../src/views/Common/AbnormalListPlus/widget/widget-duration.vue) |
| `data[].maxRequireSolveTime`、`data[].minRequireSolveTime` | 逾期标签判定，优先最大要求解决时间，缺失时用最小要求解决时间。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js) |
| `data[].eventNumber` | 鼠标悬浮时显示卡片事件编号；缺失展示 --。 | [卡片事件编号](../../src/views/Common/AbnormalListPlus/abnormal-card-header.vue) |
| `data[].exceptionEventId`、`data[].exceptionEventCode` | 点击卡片跳转 UNUSUAL_EVENTS 异常详情，code 参数优先 exceptionEventId，缺失时取 exceptionEventCode。 | [卡片多实例展开及点击](../../src/views/Common/AbnormalListPlus/abnormal-card.vue)、[异常详情跳转](../../src/utils/envUtils.js) |
| `data[].problemsName` | originalProblem.nodeName 缺失时作为“问题”文字兜底。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].originalProblem` | 读取问题对象以展示名称、问题和位置；同时用于 Array.isArray／length 判断多实例悬浮分支。它是事件 DTO 容器，不能据其子属性推导对象查询列。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js)、[问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].relatedRiskEvents`、`data[].riskEvents` | 关联风险列表优先 relatedRiskEvents（非空），否则 riskEvents；仅记录容器读取，内部风险字段单列。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].instances` | 当悬浮且 originalProblem 是长度大于 1 的数组时，遍历实例以逐项展示名称；条件读取，不代表三个页面都会返回此形态。 | [卡片多实例展开及点击](../../src/views/Common/AbnormalListPlus/abnormal-card.vue)、[卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].originalProblem.instanceName`、`data[].originalProblem.nodeName` | 普通卡片标题读取 instanceName；问题文字优先 nodeName。保留当前源码的对象读取形式，不把原注释中的 instancesName 当作实际字段。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js)、[问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].originalProblem.relatedSpaces[].instanceName` | 悬浮展开“所在位置”，将关联空间名称用顿号连接；无关联空间显示 --。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].relatedRiskEvents[].riskEventName`、`data[].riskEvents[].riskEventName` | 映射为 name 交给 WidgetWrapContainer，展示关联风险文本和展开列表。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue)、[文本及弹层列表](../../src/views/Common/AbnormalListPlus/widget/widget-wrap-container.vue) |
| `data[].instances[].instanceName` | 多实例悬浮分支逐项展示实例名称；不生成关联对象的 withColumns。 | [卡片多实例展开及点击](../../src/views/Common/AbnormalListPlus/abnormal-card.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

事件 DTO 第一层字段已明确消费，但不能直接转为 BDTP 主对象列。先核对后端内部查询的主对象、DTO 映射和 withColumns 透传位置；只为该主对象的第一层补列。

只补内部查询主对象的第一层字段；事件、问题、风险、实例和空间的内部属性不合并成对象列集。

#### 响应结构和使用边界

响应外壳：成功时读取 res.data 作为异常列表，res.total || data.length 转为 abnormalEventCount；后者在共享 hook 中计算，但这三个页面没有取用该计数，页面徽标使用列表长度／total-amount-change。依据：[一分钟轮询及响应读取](../../src/views/Common/AbnormalListPlus/useAbnormalData.js)、[电梯右侧面板](../../src/views/elevatorSystem/RightSignboard/index.vue)、[停车场右侧面板](../../src/views/parking-lot/right-side-bar/index.vue)。

卡片消费链：AbnormalListPlus → useAbnormalGroup → abnormal-card → abnormal-card-header／abnormal-card-item → widget-duration／widget-wrap-container；分组 id/name/cards、更新和加载时间由前端生成。

originalProblem、relatedRiskEvents／riskEvents、instances 以及 relatedSpaces 内部内容保留原响应；withColumns 不递归控制它们，也不据实例和空间子字段制定查询列集。

原接口响应结构：异常事件 DTO 列表 data[]；问题、关联风险、实例和关联空间仍按原接口返回，不递归裁剪。

#### 使用边界与实施说明

调用链：各页面 useAbnormalData(queryAbnormalEventListParams, customRequest) → 电梯／客流封装 → 本接口。默认请求 queryAbnormalEventList 对应 /running-monitor/queryAbnormalEventList，是另一接口，不能将共享 hook 的所有使用页面归入本接口。依据：[一分钟轮询及响应读取](../../src/views/Common/AbnormalListPlus/useAbnormalData.js)、[默认异常接口](../../src/apis/systemDiagram.ts)。

common.ts.getAbnormalListByDivideSystem 和 parkingLot.js.getAbnormalDataList 有同路径封装，但未找到业务调用；停车场的实际调用来自 PassengerFlowStatistics.js。SSE、listAbnormalEvent 和其他异常接口不能按功能相近归入本路径。

AbnormalListPlus 支持 filterIds 与 instances[].instanceId 的可选过滤，这三个页面没有传 filterIds，不列为当前三页的已消费字段。originalProblem 同时存在对象属性读取和数组条件判断，按源码分别记录；实际返回形态需接口样本确认。

原清单对 RiskEventService.getExceptionEventEquipAndIot 的说明是后端链路线索，不能证明这些事件 DTO 字段就是 listObject 主对象的原始列。当前无主对象一级映射证据，不猜测 id/localName/classCode，也不将 solveProcess 等事件字段直接追加到 withColumns。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 查询风险事件列表

接口：`POST /meoi-aim-server/queryRiskEventList`。

原接口清单标注为 SaaS 的 iot 数据信息（风险事件）接口；本仓库未建立对应前端调用及响应消费链。

当前状态：调用待确认；真实业务传参待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| SaaS 风险事件／iot 数据（原清单归类）· 具体页面入口待确认 | 当前源码未找到本路径或 queryRiskEventList 的前端封装／调用，无法确认触发操作、刷新方式和页面路由。ObjectInfoCodeGroupTask 是清单列出的后端定时任务线索，不是前端页面入口。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到调用，尚不能确认真实请求参数，不生成传参示例。

当前不能确认真实传参，不生成请求体示例。

#### 已明确消费的字段

前端直接消费链未建立；不从其他异常／风险接口猜测字段。

未找到此接口的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层及消费字段待确认，不生成可复制字段数组。

先确认直接调用入口、请求契约、返回 DTO 与内部主对象第一层的映射。仅在证据明确后建议该主对象第一层列，不借用 hover、SSE 或其他风险接口的字段。

只考虑查询主对象第一层；不对风险详情、实例、空间或 IOT 信息点内部属性制定列集。

#### 响应结构和使用边界

尚未确认此接口的响应外壳、风险事件记录及 IOT 数据消费路径；不复制异常卡片或 hover 接口的字段作为本接口消费证据。

原接口响应结构：原清单仅描述风险事件／iot 数据功能及后端链路，真实响应结构待确认。

#### 使用边界与实施说明

已检索根应用及 meoi-aim-rcrm-web、operation-duty-homepage、meos-daily-report-web 等子应用源码，未找到本接口路径或 queryRiskEventList 调用。方法、功能和 SaaS 属性来自原清单，不推定 projectId、instanceId、objectIds、分页参数或其他请求字段。

原清单提及 RiskEventService.getExceptionEventEquipAndIot 包装 listObject 数据，并与 queryEquipOrSpaceHoverInfo 共用服务，ObjectInfoCodeGroupTask 走 queryRiskEventList 链。上述服务复用不能替代此接口的独立前端消费证据。待提供调用位置／接口契约／返回样本后，再确认主对象第一层建议。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第六阶段 · 壳配置

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/shellConfig/query` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/shellConfig/queryByInfoCode` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/shellConfig/batchQueryConfigByObjectId` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |

### 查询壳范围配置

接口：`POST /shellConfig/query`。

按 scene 返回壳配置的场景、分组与配置项；用于配置页回显以及关系图、半剖图和信息点分精度的运行期配置。

当前状态：一级列待确认；当前未传 withColumns；已找到前端调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 壳配置 `/shellRangeConfiguration` → 自动需求计算条件输入／算法逻辑 | 选择对应菜单挂载组件时查询 scene=alg；保存配置成功后重新读取。子功能：算法项目参数、需求偏差、提前启停及分类对象配置。 | [自动需求计算条件输入／算法逻辑](../../src/views/xshellConfiguration/configRight/algorithmLogic.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 控制逻辑条件输入 | 选择对应菜单挂载组件时查询 scene=control；保存配置成功后重新读取。子功能：分类控制参数、对象页签及通风控制组回显。 | [控制逻辑条件输入](../../src/views/xshellConfiguration/configRight/controlLogic.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 空间需求输入条件 | 选择对应菜单挂载组件时查询 scene=space；保存配置成功后重新读取。子功能：空间品质需求参数回显。 | [空间需求输入条件](../../src/views/xshellConfiguration/configRight/spaceRequirements.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 需求目标／控制参数输入 | 选择对应菜单挂载组件时查询 scene=policy；保存配置成功后重新读取。子功能：冷源主机、泵组等对象策略参数和页签。 | [需求目标／控制参数输入](../../src/views/xshellConfiguration/configRight/frontEndOfStrategyAndControlParameters.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → AI MPC 配置 | 选择对应菜单挂载组件时查询 scene=mpc；保存配置成功后重新读取。子功能：冷源／冷热源对象及阶段配置、末端选项回显。 | [AI MPC 配置](../../src/views/xshellConfiguration/configRight/ConfigForAgentMpc.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 室外气象数据源输入 | 选择对应菜单挂载组件时查询 scene=weather；保存配置成功后重新读取。子功能：天气服务／气象站配置回显。 | [室外气象数据源输入](../../src/views/xshellConfiguration/configRight/weatherSource.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 效率指标配置 | 选择对应菜单挂载组件时查询 scene=eff；保存配置成功后重新读取。子功能：系统效率指标、对象页签和异常配置展示。 | [效率指标配置](../../src/views/xshellConfiguration/configRight/EfficiencyMetrics.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 系统图设置 | 选择对应菜单挂载组件时查询 scene=graph；保存配置成功后重新读取。子功能：流动动画、动效类型与电动阀开度阈值回显。 | [系统图设置](../../src/views/xshellConfiguration/configRight/SystemGraphSetting.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 末端配置／半剖图设置 | 选择对应菜单挂载组件时查询 scene=hsec；保存配置成功后重新读取。子功能：半剖图显隐、设备显示及环境指标回显。 | [末端配置／半剖图设置](../../src/views/xshellConfiguration/configRight/ViewHalfSectionSetting.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 报告配置 | 选择对应菜单挂载组件时查询 scene=report；保存配置成功后重新读取。子功能：报告生成开关、生成时段与时间、报告章节及温度点配置回显。 | [报告配置](../../src/views/xshellConfiguration/configRight/ViewReportConfig.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 壳配置 `/shellRangeConfiguration` → 持久化数据查询规则 | 选择对应菜单挂载组件时查询 scene=persistent_data_rule；保存配置成功后重新读取。子功能：查询逻辑和查询间隔回显。 | [持久化数据查询规则](../../src/views/xshellConfiguration/configRight/PersistentDataRule.vue)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js)、[页面路由](../../src/router/routes.js) |
| 冷源 `/ACAC`、热源 `/system/ACAH` → 系统关系图 | 冷源关系图组件初始化查询 scene=graph；热源共享关系图在 needLineFlow 开启时查询，读取阀门开度阈值、管线动画显隐和动画形状。 | [冷源关系图配置](../../src/views/ACAC/components/RelationChart/hooks/useShellConfig.js)、[共享关系图配置](../../src/views/System/shared/RelationChart/hooks/useShellConfig.js)、[冷源图初始化](../../src/views/ACAC/components/RelationChart/index.vue)、[共享图初始化](../../src/views/System/shared/RelationChart/index.vue)、[热源挂载](../../src/views/System-Heat-Source/Left/SysRelationChart.vue) |
| 空调末端 `/ac-operation-control`、半剖图 `/half-section-page` → 半剖图／空间设备关系拓扑入口 | HalfSectionView 的数据 hook 初始化时读取 scene=hsec；SpaceTopologyGraph 的 loadShellConfig 主动读取，同页并发查询复用进行中的 Promise。配置决定从设备／详情进入、分类设备显隐和空间设备关系入口方式。 | [半剖图配置读取](../../src/hooks/UseHalfSectionConfigHooks.js)、[半剖图数据初始化](../../src/components/HalfSectionView/hooks/useHalfViewDataHook.js)、[空间设备关系拓扑](../../src/components/SpaceTopologyGraph/useSpaceTopologyHook.js)、[页面路由](../../src/router/routes.js) |
| 冷源 `/ACAC`、热源 `/system/ACAH`、传统运行监控及 SystemsAndControl 的冷热源页面 → 信息点分精度配置 | 进入模块读取 scene=persistent_data_rule，取查询逻辑更新 store；同项目并发去重，请求结束清除缓存。SystemsAndControl 仅在 ACAI_RUNNING_MONITOR_TYPE 对应冷热源模块触发，不归到全部复用页面。 | [分精度运行期配置读取](../../src/hooks/useShellPrecisionConfig.ts)、[冷源入口](../../src/views/ACAC/hooks/useBaseHook.js)、[热源入口](../../src/views/System-Heat-Source/utils/index.js)、[通用系统监控条件](../../src/views/Common/SystemsAndControl/hooks/useBaseDataHook.ts)、[传统入口](../../src/views/operationMonitoring/use-utils.ts) |

#### 当前传参详情

自动需求计算条件输入／算法逻辑（POST 请求体）：

```json
{
  "scene": "alg"
}
```

当前场景固定为 alg。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[自动需求计算条件输入／算法逻辑](../../src/views/xshellConfiguration/configRight/algorithmLogic.vue)。

控制逻辑条件输入（POST 请求体）：

```json
{
  "scene": "control"
}
```

当前场景固定为 control。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[控制逻辑条件输入](../../src/views/xshellConfiguration/configRight/controlLogic.vue)。

空间需求输入条件（POST 请求体）：

```json
{
  "scene": "space"
}
```

当前场景固定为 space。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[空间需求输入条件](../../src/views/xshellConfiguration/configRight/spaceRequirements.vue)。

需求目标／控制参数输入（POST 请求体）：

```json
{
  "scene": "policy"
}
```

当前场景固定为 policy。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[需求目标／控制参数输入](../../src/views/xshellConfiguration/configRight/frontEndOfStrategyAndControlParameters.vue)。

AI MPC 配置（POST 请求体）：

```json
{
  "scene": "mpc"
}
```

当前场景固定为 mpc。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[AI MPC 配置](../../src/views/xshellConfiguration/configRight/ConfigForAgentMpc.vue)。

室外气象数据源输入（POST 请求体）：

```json
{
  "scene": "weather"
}
```

当前场景固定为 weather。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[室外气象数据源输入](../../src/views/xshellConfiguration/configRight/weatherSource.vue)。

效率指标配置（POST 请求体）：

```json
{
  "scene": "eff"
}
```

当前场景固定为 eff。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[效率指标配置](../../src/views/xshellConfiguration/configRight/EfficiencyMetrics.vue)。

系统图设置（POST 请求体）：

```json
{
  "scene": "graph"
}
```

当前场景固定为 graph。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[系统图设置](../../src/views/xshellConfiguration/configRight/SystemGraphSetting.vue)。

末端配置／半剖图设置（POST 请求体）：

```json
{
  "scene": "hsec"
}
```

当前场景固定为 hsec。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[末端配置／半剖图设置](../../src/views/xshellConfiguration/configRight/ViewHalfSectionSetting.vue)。

报告配置（POST 请求体）：

```json
{
  "scene": "report"
}
```

当前场景固定为 report。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[报告配置](../../src/views/xshellConfiguration/configRight/ViewReportConfig.vue)。

持久化数据查询规则（POST 请求体）：

```json
{
  "scene": "persistent_data_rule"
}
```

当前场景固定为 persistent_data_rule。shellConfigQuery 的 signal 是请求配置参数，不放入请求体。依据：[持久化数据查询规则](../../src/views/xshellConfiguration/configRight/PersistentDataRule.vue)。

| 参数 | 传参说明 |
| --- | --- |
| `scene` | 场景编码：alg、control、space、policy、mpc、weather、eff、graph、hsec、report、persistent_data_rule。 |
| `projectId` | 由根应用公共层默认补入；当前调用处主要传 scene。 |
| `withColumns` | 当前未传；内部对象查询是否支持透传、哪个主对象作为第一层作用对象仍需后端确认。 |

根应用接口封装使用 INTERFACE_PREFIX_MEOS 和 http.ts，公共层默认合并项目参数及请求头；示例为当前调用，未补传 withColumns。依据：[根应用公共请求层](../../src/utils/http.ts)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 响应第一层已消费字段 · 主对象列映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].groups` | 判断并遍历场景分组容器；这不是内部 listObject 主对象列的证据。 | [配置值格式化及分组遍历](../../src/views/xshellConfiguration/utils/tools.ts)、[冷源关系图配置](../../src/views/ACAC/components/RelationChart/hooks/useShellConfig.js)、[分精度运行期配置读取](../../src/hooks/useShellPrecisionConfig.ts) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].groups[].group`、`data[].groups[].items` | 按分组编码分配配置面板，遍历配置项并生成对象页签。 | [配置值格式化及分组遍历](../../src/views/xshellConfiguration/utils/tools.ts)、[壳配置菜单及组件挂载](../../src/views/xshellConfiguration/hooks/useGlobalData.js) |
| `data[].groups[].items[].code` | 识别具体配置项、查找格式化处理规则及组装配置 map。 | [配置值格式化及分组遍历](../../src/views/xshellConfiguration/utils/tools.ts)、[半剖图配置读取](../../src/hooks/UseHalfSectionConfigHooks.js)、[分精度运行期配置读取](../../src/hooks/useShellPrecisionConfig.ts) |
| `data[].groups[].items[].shellConfigValue`、`data[].groups[].items[].value`、`data[].groups[].items[].defaultValues` | 配置值回显及缺省值兜底。通用 formatter 优先 shellConfigValue 再 value；关系图缺值时用 defaultValues；半剖运行期 hook 按 value／defaultValues 读取。 | [配置值格式化及分组遍历](../../src/views/xshellConfiguration/utils/tools.ts)、[冷源关系图配置](../../src/views/ACAC/components/RelationChart/hooks/useShellConfig.js)、[半剖图配置读取](../../src/hooks/UseHalfSectionConfigHooks.js) |
| `data[].groups[].items[].objectId`、`data[].groups[].items[].objectName` | MPC 按对象分组并生成对象名称；算法过滤无 objectId 的特定配置组；策略对象页签及保存数据使用对象关联信息。 | [MPC 对象分组](../../src/views/xshellConfiguration/configRight/ConfigForAgentMpc.vue)、[算法逻辑](../../src/views/xshellConfiguration/configRight/algorithmLogic.vue)、[策略对象页签](../../src/views/xshellConfiguration/configRight/frontEndOfStrategyAndControlParameters.vue)、[配置值格式化及分组遍历](../../src/views/xshellConfiguration/utils/tools.ts) |
| `data[].groups[].items[].valSource`、`data[].groups[].items[].name` | MPC 末端选项生成 id 和显示名称。 | [MPC 配置](../../src/views/xshellConfiguration/configRight/ConfigForAgentMpc.vue) |
| `data[].groups[].items[].shellConfigValue（JSON 内容）` | 报告生成日期／时间配置解析 startTime、endTime、acrossDay、time 等；属于配置值内部 JSON，不建议为这些键补对象列。 | [报告配置](../../src/views/xshellConfiguration/configRight/ViewReportConfig.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

groups/items 中的对象关联信息和配置值仅作嵌套消费证据。原清单说泵组只取 id/localId/localName，是后端分析结论；不能因前端读取 objectId/objectName 就指定内部主对象列或裁剪配置项。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

配置响应为场景列表 → groups → items。格式化后生成 valueInputLeft/valueInputRight、对象页签、回显状态和默认值；这些前端加工属性不当作原始返回列。查询规则场景更新 store 的查询模式，关系图场景控制管线动画及阈值。各配置组及配置值内部 JSON 保留。

原接口响应结构：按 scene 返回壳配置的场景、分组与配置项；用于配置页回显以及关系图、半剖图和信息点分精度的运行期配置。

#### 使用边界与实施说明

本表记录已核实的配置页和运行期主消费路径；配置项随 scene 与后端配置变化。原清单标为低影响，泵组只取默认列的结论来自后端清单，本仓库无法独立验证 DtpRwdClient 的列设置。依据：[接口影响清单](rwd-list-object-withcolumns.md)、[壳配置接口封装](../../src/apis/xshellConfiguration.js)。

不要把新增的 queryConfigParamByGroup、queryMpcAgentCfg 等路径也归到此接口；只有上述 shellConfigQuery／shellConfigQuerySimple 调用属于本路径。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 按信息点编码查询壳配置

接口：`POST /shellConfig/queryByInfoCode`。

查询系统／对象某信息点的配置范围，供运行控制参数校验和冷热源时间表策略编辑使用。

当前状态：一级列待确认；当前未传 withColumns；已找到前端调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 传统运行监控 `/operation-monitor/:majorCode/graph`、`/:majorCode`；过滤监控 `/filter-system-graph/:majorCode` → 冷热源运行控制 | 运行策略加载后查询供水温度及当前温差／压差设定的壳配置范围；冷机组数表单挂载时查询 chillerLNum，解析为输入 min/max。 | [传统运行监控范围解析](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[过滤运行监控范围解析](../../src/views/ACoperationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[策略加载时查询](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/useColdHotData.js)、[冷机组数表单](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/coldHotRunSet/formComponents/ColderNumber.vue)、[页面路由](../../src/router/routes.js) |
| 冷热源时间表 `/cold-hot-strategic-interventions` → 新增／编辑策略弹窗 | CreateEditStrategy 挂载后并行查询 chillerLNum、chillWaterOutTempSet、heatWaterSupplyTempSet，回填壳配置范围，供冷机组数与供冷／供热供水温度规则使用。 | [冷热源策略编辑弹窗](../../src/views/coldHotStrategicInterventions/CreateEditStrategy.vue)、[页面路由](../../src/router/routes.js) |

#### 当前传参详情

冷机组数范围（POST 请求体）：

```json
{
  "objectId": "<当前系统／参数对象ID>",
  "infoCode": "chillerLNum"
}
```

对象取表单 currentInfoCodeObject.objectId 或策略弹窗 queryParams.systemId。依据：[传统运行监控范围解析](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[冷热源策略编辑弹窗](../../src/views/coldHotStrategicInterventions/CreateEditStrategy.vue)。

供水温度范围（POST 请求体）：

```json
{
  "objectId": "<当前系统ID>",
  "infoCode": "chillWaterOutTempSet"
}
```

供热模式改用 heatWaterSupplyTempSet；策略加载后的温差／压差参数还会以 runningPlan.chillWaterDetaSetType 作为 infoCode。

| 参数 | 传参说明 |
| --- | --- |
| `objectId` | 当前系统或控制参数关联对象ID；不与任意实例ID互换。 |
| `infoCode` | 当前配置项信息点编码；固定查询项或由运行策略确定。 |
| `withColumns` | 当前未传；value 是配置 DTO 字段，未确认是 BDTP 原始对象列。 |

根应用接口封装使用 INTERFACE_PREFIX_MEOS 和 http.ts，公共层默认合并项目参数及请求头；示例为当前调用，未补传 withColumns。依据：[根应用公共请求层](../../src/utils/http.ts)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 响应第一层已消费字段 · 主对象列映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.value` | 逗号分隔解析成输入 min/max；单值视为仅有 max；策略弹窗缓存 value 并用于范围约束。 | [传统运行监控范围解析](../../src/views/operationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[过滤运行监控范围解析](../../src/views/ACoperationMonitoring/operationMonitoringAside/controlAndAberrant/controls/hooks/hookUtils.ts)、[冷热源策略编辑弹窗](../../src/views/coldHotStrategicInterventions/CreateEditStrategy.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

响应 data.value 是配置值。getInfoCodeConfig 转换为 min/max，策略弹窗按 infoCode 缓存范围字符串；解析结果由前端生成，不为 min/max 新增主对象列。

原接口响应结构：查询系统／对象某信息点的配置范围，供运行控制参数校验和冷热源时间表策略编辑使用。

#### 使用边界与实施说明

同路径在 systemDiagram.ts 和 hotColdStationStrategyIntervention.ts 中分别封装；确认调用后才登记页面归属。依据：[系统图接口封装](../../src/apis/systemDiagram.ts)、[冷热源策略接口封装](../../src/apis/hotColdStationStrategyIntervention.ts)。

本接口配置值不能与信息点实时 dataValue 或其他信息点配置接口的完整 DTO 混同。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 按对象批量查询壳配置

接口：`POST /shellConfig/batchQueryConfigByObjectId`。

壳配置批量查询（原清单归类，双端，低影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 壳配置批量查询（原清单归类，双端，低影响） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：壳配置批量查询（原清单归类，双端，低影响）

#### 使用边界与实施说明

根应用及三个子应用未找到 batchQueryConfigByObjectId 路径／函数；不能借用 query 或 queryByInfoCode 的 scene、objectIds、infoCode 参数及消费字段。原清单没有提供其返回样本。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第七阶段 · 外部统计

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/external/systemStatistics/substationAndDistributionStatistics` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |
| `/external/systemStatistics/waterSupplyDrainageStatistics` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |

### 变配电系统数据统计

接口：`POST /external/systemStatistics/substationAndDistributionStatistics`。

变配电系统数据统计（原清单：双端，低影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 变配电系统数据统计（原清单：双端，低影响） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：变配电系统数据统计（原清单：双端，低影响）

#### 使用边界与实施说明

已检索本仓库源码，未找到此路径或同名调用；真实前端入口、请求参数、统计 DTO 均待确认。原清单说明统计值实际来自 IoT 缓存，对象只取 id 映射；该后端结论不等于前端读取 res.data.id，也不应把缓存统计值追加到 withColumns。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 给排水数据统计

接口：`POST /external/systemStatistics/waterSupplyDrainageStatistics`。

给排水数据统计（原清单：双端，低影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 给排水数据统计（原清单：双端，低影响） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：给排水数据统计（原清单：双端，低影响）

#### 使用边界与实施说明

已检索本仓库源码，未找到此路径或同名调用；真实前端入口、请求参数、统计 DTO 均待确认。原清单仅标低影响，不能套用变配电接口的字段、指标或请求体。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第八阶段 · 照明

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/lighting/getIllumInfo` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/lighting/setOperatingParameters` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |

### 查询照度监测数据

接口：`POST /lighting/getIllumInfo`。

室外照明的照度区和室内照明标题／传感器弹层读取照度监测 DTO，初次 HTTP 查询后由 SSE 更新。

当前状态：一级列待确认；当前未传 withColumns；已找到前端调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 室外照明 `/outdoorlighting` → 顶部天气／右侧控制区 → 照度监测／查看传感器 | weather.vue 和 useControlsInfo 均在挂载时查询；顶部显示室外照度，右侧“查看传感器”展开名称与照度列表。后续 ILLUM_INFO 消息更新数据，不把 SSE 消息当成再次 HTTP 请求。 | [室外照明顶部天气](../../src/views/lightingControl/components/weather.vue)、[室外照明控制区初始化](../../src/views/lightingControl/hooks/useControlsInfo.js)、[室外照明照度及传感器面板](../../src/views/lightingControl/controlAberrantCard/controls/monitoring.vue)、[页面路由](../../src/router/routes.js) |
| 室内照明 `/lightxplantrunmonitor` → 顶部照度／照度传感器弹层 | 页面初始化 init → getHeaderData 调用接口，写入全局 IOT 池；标题读取池中的室外照度及单位，弹层展示各传感器名称和照度。初始化对象订阅后由 ILLUM_INFO 更新。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室内照明标题及传感器弹层](../../src/views/IndoorLighting/left/Title.vue)、[页面路由](../../src/router/routes.js) |

#### 当前传参详情

室外照明（POST 请求体）：

```json
{
  "projectId": "<当前项目ID>"
}
```

两个初始化调用显式传 projectId。依据：[室外照明顶部天气](../../src/views/lightingControl/components/weather.vue)、[室外照明控制区初始化](../../src/views/lightingControl/hooks/useControlsInfo.js)。

室内照明（POST 请求体）：

```json
{}
```

调用 getIllumInfo() 未传业务参数；空对象表示无显式参数，公共层默认合并 projectId。依据：[室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[根应用公共请求层](../../src/utils/http.ts)。

| 参数 | 传参说明 |
| --- | --- |
| `projectId` | 当前项目；室外显式传，室内由公共层补入。 |
| `withColumns` | 当前未传；照度／单位来自业务值，嵌套传感器信息不能直接变成主对象列集。 |

根应用接口封装使用 INTERFACE_PREFIX_MEOS 和 http.ts，公共层默认合并项目参数及请求头；示例为当前调用，未补传 withColumns。依据：[根应用公共请求层](../../src/utils/http.ts)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 响应第一层已消费字段 · 主对象列映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.outdoorIlluminance` | 顶部／右侧显示室外照度；室内写入项目 outdoorIlluminance 信息点的 dataValue。 | [室外照明顶部天气](../../src/views/lightingControl/components/weather.vue)、[室外照明照度及传感器面板](../../src/views/lightingControl/controlAberrantCard/controls/monitoring.vue)、[室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室内照明标题及传感器弹层](../../src/views/IndoorLighting/left/Title.vue) |
| `data.unit` | 室内照明写池并用于顶部和传感器弹层单位展示；室外照度面板使用固定 lx 文案。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室内照明标题及传感器弹层](../../src/views/IndoorLighting/left/Title.vue) |
| `data.lightingSidebarSensorInfoVO` | 判断是否有传感器、遍历传感器列表并初始化池／订阅对象集合。 | [室外照明照度及传感器面板](../../src/views/lightingControl/controlAberrantCard/controls/monitoring.vue)、[室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室内照明标题及传感器弹层](../../src/views/IndoorLighting/left/Title.vue) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.lightingSidebarSensorInfoVO[].instanceId`、`data.lightingSidebarSensorInfoVO[].instanceName` | 室内映射为 id/localName；名称用于弹层及室外传感器行展示。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室外照明照度及传感器面板](../../src/views/lightingControl/controlAberrantCard/controls/monitoring.vue)、[室内照明标题及传感器弹层](../../src/views/IndoorLighting/left/Title.vue) |
| `data.lightingSidebarSensorInfoVO[].illum`、`data.lightingSidebarSensorInfoVO[].infoCode` | illum 映射为点值；infoCode 缺失时用 illum 作为池键。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室外照明照度及传感器面板](../../src/views/lightingControl/controlAberrantCard/controls/monitoring.vue) |
| `data.lightingSidebarSensorInfoVO[].classCode` | 室内 setDashboardSSE 按 classCode 聚合传感器等对象的订阅ID。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

HTTP 响应业务 data 含 outdoorIlluminance、unit 和 lightingSidebarSensorInfoVO。室内读取并写全局池；派生 id/localName/dataValue 为前端加工字段。传感器条目不属于主对象第一层字段建议；sunRise/sunSet 来自 weather/sunRiseAndSet，不归到本接口。

原接口响应结构：室外照明的照度区和室内照明标题／传感器弹层读取照度监测 DTO，初次 HTTP 查询后由 SSE 更新。

#### 使用边界与实施说明

两套照明 API 文件均封装同一路径；current lighting 实际页面路由为 /outdoorlighting 和 /lightxplantrunmonitor，不根据目录名虚构 /IndoorLighting。室内传感器列表来自初始 HTTP 结果，后续 ILLUM_INFO 处理写池更新值；不承诺推送会替换初始传感器目录。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 设置照明运行参数／手自动状态

接口：`POST /lighting/setOperatingParameters`。

照明控制（原清单：边缘端，中影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；有封装，业务调用待确认。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 照明运行参数设置 · 具体页面触发入口待确认 | 清单将其列为照明控制接口；当前控制按钮已找到其他请求链，尚不能确认本路径在哪个页面实际执行。 | [保留的照明封装](../../src/apis/LightingDetail.ts)、[公共控制请求选择](../../src/hooks/useGeneralControl.js)、[回路局部函数](../../src/views/lightingControl/components/loopList.vue)、[批量控制局部函数](../../src/views/lightingControl/components/batchControl.vue) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：照明控制（原清单：边缘端，中影响）

#### 使用边界与实施说明

LightingDetail.ts 仍保留此 POST 封装，但没有找到对这一导出函数的实际业务调用。当前室外照明 loopList.vue、batchControl.vue 的 setsetOperatingParameters 只是局部函数名，实际调用 useGeneralControl.controlFn，由 batchCommandSend／commandExecuteChangeManualAutoStatus 处理；不能拿这些请求体或成功／失败统计来填本接口。传统空调页面导入的同名 setOperatingParameters 来自 systemDiagram.ts，同样不能归入此路径。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

这是控制写接口。withColumns 仅在其内部确有主对象查询并支持传递时讨论；不自行添加查询参数到控制契约，本次未发起控制请求。

## 第九阶段 · 边缘端专属

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/client-server/listEquipmentDetails` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |
| `/client-server/querySystemRelationObjects` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |
| `/client-server/queryRelationObjectsAndSpace` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 调用待确认 |

### 查询设备详情列表

接口：`POST /client-server/listEquipmentDetails`。

查询设备详情列表（原清单：边缘端专属，中影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 查询设备详情列表（原清单：边缘端专属，中影响） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：查询设备详情列表（原清单：边缘端专属，中影响）

#### 使用边界与实施说明

本仓库根应用及子应用未找到 listEquipmentDetails 路径或调用。前端的其他设备详情、关系图、空间接口不能证明此 client-server 路径已被调用；真实入口、触发场景、请求ID键、分类／分页字段与响应均待确认。只保留原清单描述，不从“设备／空间”名称推定 id/localName 列集。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 查询系统关联设备、管网、竖井和空间

接口：`POST /client-server/querySystemRelationObjects`。

查询系统关联设备、管网、竖井和空间（原清单：边缘端专属，中影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 查询系统关联设备、管网、竖井和空间（原清单：边缘端专属，中影响） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：查询系统关联设备、管网、竖井和空间（原清单：边缘端专属，中影响）

#### 使用边界与实施说明

本仓库根应用及子应用未找到 querySystemRelationObjects 路径或调用。前端的其他设备详情、关系图、空间接口不能证明此 client-server 路径已被调用；真实入口、触发场景、请求ID键、分类／分页字段与响应均待确认。只保留原清单描述，不从“设备／空间”名称推定 id/localName 列集。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 查询项目设备和空调机房空间

接口：`POST /client-server/queryRelationObjectsAndSpace`。

查询项目设备和空调机房空间（原清单：边缘端专属，中影响）

当前状态：调用待确认；真实调用及一级查询范围待确认；未找到前端直接调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 查询项目设备和空调机房空间（原清单：边缘端专属，中影响） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

当前源码未找到对应调用，尚不能确认真实请求参数，不生成传参示例。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未找到此项的前端直接消费证据，一级及嵌套字段均待确认。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：查询项目设备和空调机房空间（原清单：边缘端专属，中影响）

#### 使用边界与实施说明

本仓库根应用及子应用未找到 queryRelationObjectsAndSpace 路径或调用。前端的其他设备详情、关系图、空间接口不能证明此 client-server 路径已被调用；真实入口、触发场景、请求ID键、分类／分页字段与响应均待确认。只保留原清单描述，不从“设备／空间”名称推定 id/localName 列集。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第十阶段 · SaaS 专属

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `/running-standard/previewProjectBusinessTime` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 一级列待确认 |
| `/runAnalysis/listInfoCode` | POST | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 一级列待确认 |

### 预览指定日期营业时间

接口：`POST /running-standard/previewProjectBusinessTime`。

运行标准的基本信息面板展示日期类型、项目营业时间及特殊营业时间配置；按选定日期分页查询。

当前状态：一级列待确认；当前未传 withColumns；已找到前端调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 运行标准 `/operation-criterion` → 基本信息 → 营业时间／特殊配置卡片 | 面板挂载和选择日期变化时 fresh 查询第一页；展开卡片后点击“加载更多”查询后续页。按结果展示日期类型、项目营业时间、特殊配置数量和对象卡片。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue)、[营业时间卡片](../../src/views/operationCriterion/components/baseInfo/baseInfoCard.vue)、[分页参数生成](../../src/hooks/usePage.js)、[页面路由](../../src/router/routes.js) |

#### 当前传参详情

基本信息第一页（POST 请求体）：

```json
{
  "workDate": "<currentDate：当前选择日期>",
  "page": 1,
  "pageSize": 20
}
```

usePage 提供 page/pageSize；切换日期重置第一页。

加载更多（POST 请求体）：

```json
{
  "workDate": "<currentDate：当前选择日期>",
  "page": "<递增页码>",
  "pageSize": 20
}
```

面板展开且未加载完时，通过“加载更多”触发。

| 参数 | 传参说明 |
| --- | --- |
| `workDate` | 由运行标准当前选择日期传入；不改为 beginDate/endDate 时间区间。 |
| `page / pageSize` | usePage 提供的分页参数，当前每页20条。 |
| `projectId` | 根应用公共层默认补入。 |
| `withColumns` | 当前未传；对象信息在 customConfig 内，不能据它生成集合内各对象的列集。 |

根应用接口封装使用 INTERFACE_PREFIX_MEOS 和 http.ts，公共层默认合并项目参数及请求头；示例为当前调用，未补传 withColumns。依据：[根应用公共请求层](../../src/utils/http.ts)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 响应第一层已消费字段 · 主对象列映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.customConfigCount` | 特殊营业时间配置数量、是否展示卡片区域、分页总数和停止加载依据。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue) |
| `data.calendarTags` | 映射日期类型标签；无标签显示 --。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue) |
| `data.businessTimeRange` | 展示项目营业时间，00:00-23:59 转为全天，23:59 展示为24:00；无时间段显示歇业。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue) |
| `data.customConfig` | 特殊营业时间配置集合，生成卡片、对象引用数查询和对象ID映射。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.customConfig[].id`、`data.customConfig[].objectType` | 按ID关联配置；非 space 对象组装下一接口 specialBusinessTimeQuoteCount 的对象参数。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue) |
| `data.customConfig[].businessTimeRange` | 前端复制为 timeRange，用于卡片营业时间展示。 | [基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue)、[营业时间卡片](../../src/views/operationCriterion/components/baseInfo/baseInfoCard.vue) |
| `data.customConfig[].localName`、`data.customConfig[].buildingLocalName`、`data.customConfig[].floorLocalName` | 对象卡片标题和楼栋／楼层括号位置展示。 | [营业时间卡片](../../src/views/operationCriterion/components/baseInfo/baseInfoCard.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

响应 DTO 的 customConfigCount/calendarTags/businessTimeRange/customConfig 已明确读取。卡片数据随后与 specialBusinessTimeQuoteCount 结果合并；num、objectId 等引用统计以及前端生成的 timeRange 不当作本接口原始返回字段。customConfig 内对象及时间段保持原结构。

原接口响应结构：运行标准的基本信息面板展示日期类型、项目营业时间及特殊营业时间配置；按选定日期分页查询。

#### 使用边界与实施说明

原清单标为 SaaS 专属；前端路由和封装没有仅凭该标签增加环境分支。useBaseInfoHook.js 还有 {workDate} 的辅助封装，但未找到业务调用，不额外归到页面。实际分页消费依据：[基本信息查询及分页](../../src/views/operationCriterion/components/baseInfo/index.vue)。

返回对象位于 customConfig 内部，本次不因此给它们或关联对象分别补 withColumns。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 查询设备分析可选信息点

接口：`POST /runAnalysis/listInfoCode`。

运行分析的设备分析／新风分析根据已选设备查询可选信息点，生成参数树、分组图表和枚举值展示。

当前状态：一级列待确认；当前未传 withColumns；已找到前端调用。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 运行分析 `/runAnalysis` → 设备分析 → 末端设备分析／新风分析 → 参数选择 | 设备选择弹层收起后，已选设备变化且非空时经5ms debounce 查询；从关联设备跳转初始化时带设备ID查询。结果建立 code 索引，移除不可用的已选参数，按信息点分组和单位生成参数选择树及分析曲线。 | [设备信息点查询及选择触发](../../src/views/runAnalysis/hooks/useEquipAnalysis.js)、[设备分析页面挂载](../../src/views/runAnalysis/equipmentAnalysis/index.vue)、[分析类型入口](../../src/views/runAnalysis/index.vue)、[页面路由](../../src/router/routes.js) |

#### 当前传参详情

末端设备分析（POST 请求体）：

```json
{
  "objectIds": [
    "<已选设备ID>"
  ],
  "secondType": "RUN_ANALYSIS_AIR_TERMINAL"
}
```

objectIds 来自 curSelectedEquipIds；没有已选设备时不查询。

新风分析（POST 请求体）：

```json
{
  "objectIds": [
    "<已选设备ID>"
  ],
  "secondType": "RUN_ANALYSIS_FRESH_AIR"
}
```

secondType 随分析子类型切换；设备列表接口使用的 classCode 不属于本请求。

| 参数 | 传参说明 |
| --- | --- |
| `objectIds` | 已选设备ID数组。 |
| `secondType` | RUN_ANALYSIS_AIR_TERMINAL／RUN_ANALYSIS_FRESH_AIR。 |
| `projectId` | 根应用公共层默认补入。 |
| `withColumns` | 当前未传；返回信息点定义与内部设备主对象列未建立对应关系。 |

根应用接口封装使用 INTERFACE_PREFIX_MEOS 和 http.ts，公共层默认合并项目参数及请求头；示例为当前调用，未补传 withColumns。依据：[根应用公共请求层](../../src/utils/http.ts)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 响应第一层已消费字段 · 主对象列映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].code` | 信息点索引键、参数树节点ID、所选参数有效性过滤和后续查询信息点编码。 | [设备信息点查询及选择触发](../../src/views/runAnalysis/hooks/useEquipAnalysis.js)、[参数树和分析图表数据](../../src/views/runAnalysis/utils/index.js) |
| `data[].groupCode`、`data[].groupName` | 按信息点大类分组、参数树组名称及图表组信息。 | [设备信息点查询及选择触发](../../src/views/runAnalysis/hooks/useEquipAnalysis.js)、[参数树和分析图表数据](../../src/views/runAnalysis/utils/index.js) |
| `data[].unit` | 按单位拆分图表组，生成分析图表单位信息。 | [设备信息点查询及选择触发](../../src/views/runAnalysis/hooks/useEquipAnalysis.js)、[参数树和分析图表数据](../../src/views/runAnalysis/utils/index.js) |
| `data[].aliasName`、`data[].name` | 参数树和曲线显示名优先 aliasName；name 也用于图表信息点列表。 | [参数树和分析图表数据](../../src/views/runAnalysis/utils/index.js) |
| `data[].dataSources`、`data[].dataSource` | dataSources 透传到图表点并用于枚举解析；dataSource 透传至信息点描述对象，两个键按现有代码分别记录。 | [参数树和分析图表数据](../../src/views/runAnalysis/utils/index.js)、[分析参数值及枚举展示](../../src/views/runAnalysis/equipmentAnalysis/PanelData.vue) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].dataSources[].code`、`data[].dataSources[].name` | 在 PanelData 将数值匹配枚举 code，显示枚举 name；不用于设备主对象补列。 | [分析参数值及枚举展示](../../src/views/runAnalysis/equipmentAnalysis/PanelData.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

返回为信息点定义列表。group/code/name/aliasName/unit 和枚举定义用于参数选择和图表展示；图表时序值来自 dashboard/batchQueryPeriodData，不归到本接口。前端生成 children/id 和图表结构不当作原始设备列。

原接口响应结构：运行分析的设备分析／新风分析根据已选设备查询可选信息点，生成参数树、分组图表和枚举值展示。

#### 使用边界与实施说明

原清单标为 SaaS 专属。请求的具体 secondType 常量来自 [分析类型定义](../../src/views/runAnalysis/variable.ts)；API 封装为 getInfoCodeListByEquipIds。依据：[设备信息点查询及选择触发](../../src/views/runAnalysis/hooks/useEquipAnalysis.js)、[运行分析封装](../../src/apis/runAnalysis.js)。

这里只确认信息点定义 DTO 的消费，不能为内部设备查询直接追加 code/name/groupCode/unit，也不把枚举子字段放入 withColumns。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第十一阶段 · 非 HTTP 通道

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `SSE IllumInfo / IllumInfoEdge` | SSE | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 通道映射待确认 |
| `SSE AbnormalDataListDivideSystem` | SSE | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 通道映射待确认 |
| `SSE CloudIotDataEvent / EquipmentBusiness` | SSE | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 通道映射待确认 |

### 照度监测推送

SSE 通道：`SSE SSE IllumInfo / IllumInfoEdge`。

原清单列出 IllumInfo／IllumInfoEdge；已核对前端同类照度订阅 ILLUM_INFO，但与后端类名的对应关系待确认。

当前状态：通道映射待确认；当前订阅封装未接收 withColumns；前端 ILLUM_INFO 已确认。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 室外照明 `/outdoorlighting` → 天气栏／照度监测 | 地图 SSE 参数按项目／楼层范围更新订阅；收到 ILLUM_INFO 后 weather.vue 替换 monitoringData，index.vue 分发到控制区。页面卸载移除监听。 | [室外照明顶部天气](../../src/views/lightingControl/components/weather.vue)、[室外订阅](../../src/views/lightingControl/hooks/useMapSSE.js)、[消息分发](../../src/views/lightingControl/index.vue) |
| 室内照明 `/lightxplantrunmonitor` → 照度标题／传感器弹层 | 设备及传感器数据准备完成后创建 DASHBOARD 订阅，收到 ILLUM_INFO 时写入项目照度和传感器点值，标题从全局池更新。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[室内订阅](../../src/views/IndoorLighting/hooks/useDashboardSSE.js)、[SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js)、[室内照明标题及传感器弹层](../../src/views/IndoorLighting/left/Title.vue) |

#### 当前传参详情

室外照明订阅（当前实际封装）（订阅配置）：

```json
[
  {
    "subscribeType": "LIGHT_MONITORING",
    "projectId": "<当前项目ID>",
    "instanceId": "<项目ID或当前范围ID>",
    "instanceType": "<PROJECT／BUILDING／FLOOR>",
    "eventType": [
      "LIGHT_DEMAND_CHANGE",
      "LIGHT_LOOP",
      "LIGHT_SPACE_STATUS",
      "LIGHT_EQUIPMENT_STATUS",
      "ILLUM_INFO",
      "LIGHTING_LAMP_FUNC_TYPE_STATUS",
      "PAGE_BROADCAST",
      "ABNORMAL_EVENT"
    ],
    "claasCode2objectIds": {
      "<分类编码>": [
        "<对象ID>"
      ]
    },
    "demandTemplateType": "<当前模板类型>"
  }
]
```

发送至 INTERFACE_PREFIX_MEOS_COMPUTE/server-event/sse/subscribe，method=POST，body 是订阅数组；此处保留同通道的完整 eventType。依据：[订阅参数封装](../../src/components/hooks/useSinglePOSTSSEClient.js)。

室内照明 DASHBOARD 订阅（订阅配置）：

```json
[
  {
    "subscribeType": "LIGHT_MONITORING",
    "projectId": "<当前项目ID>",
    "instanceId": "<当前项目ID>",
    "instanceType": "PROJECT",
    "eventType": [
      "IOT_DATA_CHANGE",
      "CLOUD_IOT_DATA_CHANGE",
      "ILLUM_INFO"
    ],
    "eventParamMap": {
      "CLOUD_IOT_DATA_CHANGE": {
        "objectIdAndInfoCodes": {
          "<对象ID>": [
            "<信息点编码>"
          ]
        },
        "templateTypes": [
          "CUSTOM_IOT"
        ]
      }
    },
    "claasCode2objectIds": {
      "<分类编码>": [
        "<对象ID>"
      ]
    },
    "urlQuery": "IOT_DATA_CHANGE--CLOUD_IOT_DATA_CHANGE--ILLUM_INFO--DASHBOARD"
  }
]
```

urlQuery 由 SSEClient 转为 URL 查询串标记并从发送 body 删除；不作为 withColumns。

| 参数 | 传参说明 |
| --- | --- |
| `subscribeType` | 实际为 LIGHT_MONITORING；原清单类名不作为 eventType 直接提交。 |
| `eventType` | 前端事件名 ILLUM_INFO；数组中的其他事件仍保留。 |
| `instanceId / instanceType` | 当前项目／楼栋／楼层订阅范围。 |
| `claasCode2objectIds` | 现有封装键名包含 claas 拼写，按分类组织对象ID。 |
| `eventParamMap` | 室内订阅为 CLOUD_IOT_DATA_CHANGE 配置对象信息点及 CUSTOM_IOT 模板。 |
| `withColumns` | useSinglePOSTSSEClient 参数白名单没有接收／传出该字段；不向订阅请求直接追加。 |

订阅通过 SSEClient，服务前缀为 INTERFACE_PREFIX_MEOS_COMPUTE；其头部／连接行为按 SSEClient 处理，不套用普通 http.ts 请求体。依据：[订阅参数封装](../../src/components/hooks/useSinglePOSTSSEClient.js)、[SSE 连接及 urlQuery 处理](../../src/utils/SSEClient.js)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 现行 ILLUM_INFO 消息第一层消费 · 原清单通道映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.outdoorIlluminance`、`data.unit` | 现行 ILLUM_INFO 写入项目照度及单位，或更新室外监测对象。 | [SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js)、[室外照明顶部天气](../../src/views/lightingControl/components/weather.vue) |
| `data.lightingSidebarSensorInfoVO` | 遍历推送传感器并回填点值；室外整体替换用于显示传感器。 | [SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js)、[室外照明控制区初始化](../../src/views/lightingControl/hooks/useControlsInfo.js) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data.lightingSidebarSensorInfoVO[].instanceId`、`data.lightingSidebarSensorInfoVO[].instanceName`、`data.lightingSidebarSensorInfoVO[].illum`、`data.lightingSidebarSensorInfoVO[].infoCode` | 映射传感器ID、名称和照度，infoCode 缺省为 illum；子字段只作现行消息消费参考。 | [SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js)、[室外照明照度及传感器面板](../../src/views/lightingControl/controlAberrantCard/controls/monitoring.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

这里的已消费字段来自前端 ILLUM_INFO 回调接收的 data。原清单 IllumInfo／IllumInfoEdge 是后端线索，本仓库没有对应同名字面事件，不宣称已验证一一映射。

原接口响应结构：原清单列出 IllumInfo／IllumInfoEdge；已核对前端同类照度订阅 ILLUM_INFO，但与后端类名的对应关系待确认。

#### 使用边界与实施说明

推送承载数据可能由内部查询生成，但当前订阅契约没有 withColumns。若要补列，应先在后端确定生成推送数据的主对象查询及第一层列；不把 data.outdoorIlluminance 或传感器子字段当作主对象列。依据：[订阅参数封装](../../src/components/hooks/useSinglePOSTSSEClient.js)、[前端事件名常量](../../src/utils/SSEEventTypes.js)。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 按系统划分异常推送

SSE 通道：`SSE SSE AbnormalDataListDivideSystem`。

原清单通道 AbnormalDataListDivideSystem；前端同类异常通道实际订阅 ABNORMAL_EVENT，具体后端对应待确认。

当前状态：通道映射待确认；当前订阅封装未接收 withColumns；前端 ABNORMAL_EVENT 已确认。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 冷源 `/ACAC` → 异常事件面板／对象异常状态 | 场景对象准备后按分类ID更新异常订阅；收到 ABNORMAL_EVENT 将事件写池，列表从相关对象ID汇总并刷新。 | [冷源异常订阅](../../src/views/ACAC/hooks/useAbnormalSSEHook.js)、[冷源对象范围订阅触发](../../src/views/ACAC/hooks/useBaseHook.js)、[异常列表 SSE 和池回调](../../src/views/Common/AbnormalListPlus/useAbnormalDataWithSSE.js)、[全局池数据读写](../../src/hooks/responsiveDock.js) |
| 室内照明 `/lightxplantrunmonitor`、通用 SystemsAndControl 页面 → 异常事件列表 | 室内照明设备列表准备后 setAbnormalHandle 创建异常订阅；通用系统按 classCodeEquipIdsMap 变化重建范围，初始 HTTP 异常查询与后续推送分别执行。 | [室内照明初始化及写池](../../src/views/IndoorLighting/hooks/useBaseHook.js)、[通用系统异常订阅](../../src/views/Common/SystemsAndControl/hooks/useAbnormalEventHook.ts)、[异常列表 SSE 和池回调](../../src/views/Common/AbnormalListPlus/useAbnormalDataWithSSE.js) |

#### 当前传参详情

冷源异常订阅（订阅配置）：

```json
[
  {
    "subscribeType": "AIR_CONDITIONING_COLD_SOURCE",
    "projectId": "<当前项目ID>",
    "instanceId": "<当前项目ID>",
    "instanceType": "PROJECT",
    "eventType": [
      "ABNORMAL_EVENT"
    ],
    "eventParamMap": {},
    "claasCode2objectIds": {
      "<分类编码>": [
        "<场景对象ID>"
      ]
    },
    "urlQuery": "ABNORMAL_EVENT"
  }
]
```

冷源 RUNNING_MONITOR_TYPE 作为 subscribeType；通用 SystemsAndControl 使用当前模块 subscribeType。urlQuery 转为 URL 标记。依据：[冷源异常订阅](../../src/views/ACAC/hooks/useAbnormalSSEHook.js)、[订阅参数封装](../../src/components/hooks/useSinglePOSTSSEClient.js)。

| 参数 | 传参说明 |
| --- | --- |
| `subscribeType` | 当前运行模块订阅类型。 |
| `eventType` | 现行事件 ABNORMAL_EVENT；没有找到 AbnormalDataListDivideSystem 同名订阅。 |
| `claasCode2objectIds` | 当前页面对象分类ID集合。 |
| `withColumns` | 订阅封装不支持此字段；需先确认后端生成消息的主对象查询。 |

订阅通过 SSEClient，服务前缀为 INTERFACE_PREFIX_MEOS_COMPUTE；其头部／连接行为按 SSEClient 处理，不套用普通 http.ts 请求体。依据：[订阅参数封装](../../src/components/hooks/useSinglePOSTSSEClient.js)、[SSE 连接及 urlQuery 处理](../../src/utils/SSEClient.js)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 现行 ABNORMAL_EVENT 消息第一层消费 · 原清单通道映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].id` | 定位对象池并作为刷新回调 objectId。 | [SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js)、[全局池数据读写](../../src/hooks/responsiveDock.js) |
| `data[].exceptionEventId` | 池内去重与替换事件，列表汇总去重，回调更新列表刷新时间。 | [全局池数据读写](../../src/hooks/responsiveDock.js)、[异常列表 SSE 和池回调](../../src/views/Common/AbnormalListPlus/useAbnormalDataWithSSE.js) |
| `data[].exceptionEventStatus` | 已存在事件为 RESOLVED 时移除，否则替换；新事件只有 UNRESOLVED 时插入对象异常列表。 | [全局池数据读写](../../src/hooks/responsiveDock.js) |
| `data[].exceptionStartTime` | 全局池汇总事件按开始时间倒序；卡片排序／持续时长。 | [全局池数据读写](../../src/hooks/responsiveDock.js)、[卡片分组](../../src/views/Common/AbnormalListPlus/useAbnormalGroup.js) |
| `data[].solveProcess` | 按 FIND_EXCEPTION／SOLVING 分为“未响应／排查处理中”；其他状态归入 Solved，但当前返回的展示组只含前两组。 | [分组和排序](../../src/views/Common/AbnormalListPlus/useAbnormalGroup.js) |
| `data[].importanceDegree` | 异常等级标签及标签颜色、悬浮样式；按等级排序时决定优先级。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js)、[分组和排序](../../src/views/Common/AbnormalListPlus/useAbnormalGroup.js)、[严重程度枚举](../../src/views/Common/AbnormalListPlus/config.js) |
| `data[].duration` | 缺少可用于计算的当前时间／开始时间时，作为持续时长分钟数的兜底。 | [持续时长组件](../../src/views/Common/AbnormalListPlus/widget/widget-duration.vue) |
| `data[].maxRequireSolveTime`、`data[].minRequireSolveTime` | 逾期标签判定，优先最大要求解决时间，缺失时用最小要求解决时间。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js) |
| `data[].eventNumber` | 鼠标悬浮时显示卡片事件编号；缺失展示 --。 | [卡片事件编号](../../src/views/Common/AbnormalListPlus/abnormal-card-header.vue) |
| `data[].exceptionEventId`、`data[].exceptionEventCode` | 点击卡片跳转 UNUSUAL_EVENTS 异常详情，code 参数优先 exceptionEventId，缺失时取 exceptionEventCode。 | [卡片多实例展开及点击](../../src/views/Common/AbnormalListPlus/abnormal-card.vue)、[异常详情跳转](../../src/utils/envUtils.js) |
| `data[].problemsName` | originalProblem.nodeName 缺失时作为“问题”文字兜底。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].originalProblem` | 读取问题对象以展示名称、问题和位置；同时用于 Array.isArray／length 判断多实例悬浮分支。它是事件 DTO 容器，不能据其子属性推导对象查询列。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js)、[问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].relatedRiskEvents`、`data[].riskEvents` | 关联风险列表优先 relatedRiskEvents（非空），否则 riskEvents；仅记录容器读取，内部风险字段单列。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].instances` | 当悬浮且 originalProblem 是长度大于 1 的数组时，遍历实例以逐项展示名称；条件读取，不代表三个页面都会返回此形态。 | [卡片多实例展开及点击](../../src/views/Common/AbnormalListPlus/abnormal-card.vue)、[卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js) |

##### 嵌套或关联结构消费 · 不用于 withColumns 补列

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].originalProblem.instanceName`、`data[].originalProblem.nodeName` | 普通卡片标题读取 instanceName；问题文字优先 nodeName。保留当前源码的对象读取形式，不把原注释中的 instancesName 当作实际字段。 | [卡片标签和名称](../../src/views/Common/AbnormalListPlus/useAbnormalCard.js)、[问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].originalProblem.relatedSpaces[].instanceName` | 悬浮展开“所在位置”，将关联空间名称用顿号连接；无关联空间显示 --。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue) |
| `data[].relatedRiskEvents[].riskEventName`、`data[].riskEvents[].riskEventName` | 映射为 name 交给 WidgetWrapContainer，展示关联风险文本和展开列表。 | [问题、关联风险和位置](../../src/views/Common/AbnormalListPlus/abnormal-card-item.vue)、[文本及弹层列表](../../src/views/Common/AbnormalListPlus/widget/widget-wrap-container.vue) |
| `data[].instances[].instanceName` | 多实例悬浮分支逐项展示实例名称；不生成关联对象的 withColumns。 | [卡片多实例展开及点击](../../src/views/Common/AbnormalListPlus/abnormal-card.vue) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

前端 ABNORMAL_EVENT 回调遍历 data[] → setAbnormalEvent；池按 id/exceptionEventId 管理事件状态。列表通过 getAbnormalEventsList 聚合，并交给 AbnormalListPlus 展示；卡片字段与第五阶段已核实的共用组件一致，作为现行前端消息消费参考，不当作原清单通道映射已验证。

原接口响应结构：原清单通道 AbnormalDataListDivideSystem；前端同类异常通道实际订阅 ABNORMAL_EVENT，具体后端对应待确认。

#### 使用边界与实施说明

第五阶段 getAbnormalDataListDivideSystem 的电梯／客流／停车场三个页面使用一分钟 HTTP 轮询；不能因原清单 SSE 名称相近，宣称这三个列表使用本推送。当前 ABNORMAL_EVENT 订阅、消费与原清单后端通道对应关系需后端确认。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 设备 IOT 业务数据推送

SSE 通道：`SSE SSE CloudIotDataEvent / EquipmentBusiness`。

原清单 CloudIotDataEvent／EquipmentBusiness；现行前端订阅 CLOUD_IOT_DATA_CHANGE／EQUIPMENT_BUSINESS，对应后端通道仍待确认。

当前状态：通道映射待确认；订阅白名单不支持 withColumns；已核对现行 IOT 消费；业务事件处理待确认。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 冷源 `/ACAC` → 关系图／对象详情；室内照明 `/lightxplantrunmonitor` → 看板与对象点值 | 关系图／设备数据准备后按对象信息点集合订阅 CLOUD_IOT_DATA_CHANGE；消息到达后以 objectId+infoCode 合并，300ms 批量回填池，参数及状态由池驱动刷新。 | [冷源图订阅](../../src/views/ACAC/hooks/useRelationChartSSE.js)、[冷源对象详情](../../src/views/ACAC/left/index.vue)、[室内照明订阅](../../src/views/IndoorLighting/hooks/useDashboardSSE.js)、[SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js) |
| 对象详情入口：污水处理 `/ws-sewage-treatment`、通风感知 `/ventilation-perception`、卫生间 `/system/TOILET`、光伏 `/system/SEEA`、厨房排油烟 `/kitchen-fumes` | 选中对象ID变化后加载详情模板，按返回分类ID集合订阅；清空选择关闭订阅。云端订阅 CLOUD_IOT_DATA_CHANGE，边缘分支使用 IOT_DATA_CHANGE；EQUIPMENT_BUSINESS 在事件列表中，但当前通用处理映射没有此事件 handler。 | [对象详情订阅](../../src/hooks/useObjectInfoSSE.js)、[选中对象后的详情加载与订阅](../../src/hooks/useObjectInfoDataByTemplateHook.js)、[污水处理入口](../../src/views/WSSewageTreatment/left/index.vue)、[通风入口](../../src/views/VentPerceptionUpgraded/index.vue)、[卫生间入口](../../src/views/toilet/hooks/useBaseDataHook.js)、[光伏入口](../../src/views/SEEA/index.vue)、[排油烟入口](../../src/views/KitchenFumes/index.vue)、[页面路由](../../src/router/routes.js) |
| 空调末端 `/ac-operation-control` → 对象详情 | 详情 hook 按 NEW_CLASS_CODE_LIST 条件启用 SSE；云端半剖图分类扩展 DETAIL／HALF_VIEW 模板，不对全部选择对象承诺开启订阅。 | [末端详情条件](../../src/views/ACOperationControl/hooks/useACGlobalData.js)、[选中对象后的详情加载与订阅](../../src/hooks/useObjectInfoDataByTemplateHook.js) |

#### 当前传参详情

冷源关系图云端信息点订阅（订阅配置）：

```json
[
  {
    "subscribeType": "<当前 runningMonitorType>",
    "projectId": "<当前项目ID>",
    "instanceId": "<当前项目ID>",
    "instanceType": "PROJECT",
    "eventType": [
      "IOT_DATA_CHANGE",
      "CLOUD_IOT_DATA_CHANGE"
    ],
    "eventParamMap": {
      "CLOUD_IOT_DATA_CHANGE": {
        "templateTypes": [
          "CUSTOM_IOT"
        ],
        "objectIdAndInfoCodes": {
          "<对象ID>": [
            "<信息点编码>"
          ]
        }
      }
    },
    "claasCode2objectIds": {
      "<分类编码>": [
        "<对象ID>"
      ]
    },
    "urlQuery": "IOT_DATA_CHANGE--CLOUD_IOT_DATA_CHANGE"
  }
]
```

对象ID／信息点集合由页面图节点构建；urlQuery 转为 URL 查询标记。

对象详情云端订阅（订阅配置）：

```json
[
  {
    "subscribeType": "<当前菜单 SUBSCRIBE_TYPE>",
    "projectId": "<当前项目ID>",
    "instanceId": "<当前项目ID>",
    "instanceType": "PROJECT",
    "eventType": [
      "CLOUD_IOT_DATA_CHANGE",
      "ABNORMAL_EVENT",
      "RELEASE_INTERVENTION",
      "INFO_CODE_CONFIG_EVENT",
      "DANGER_EVENT",
      "EQUIPMENT_BUSINESS"
    ],
    "eventTypeParam": {
      "INFO_CODE_CONFIG_EVENT": {
        "templateType": "DETAIL"
      },
      "CLOUD_IOT_DATA_CHANGE": {
        "templateType": "DETAIL"
      }
    },
    "eventParamMap": {
      "INFO_CODE_CONFIG_EVENT": {
        "templateType": "DETAIL"
      },
      "CLOUD_IOT_DATA_CHANGE": {
        "templateType": "DETAIL"
      }
    },
    "claasCode2objectIds": {
      "<分类编码>": [
        "<对象ID>"
      ]
    },
    "urlQuery": "INFO"
  }
]
```

完整记录 useObjectInfoSSEGlobal 当前云端默认参数；config 可覆写两份事件参数。边缘分支将 IOT 事件换为 IOT_DATA_CHANGE。

| 参数 | 传参说明 |
| --- | --- |
| `eventType` | 当前前端事件名 CLOUD_IOT_DATA_CHANGE；设备业务事件为 EQUIPMENT_BUSINESS，原清单类名不能直接用于订阅。 |
| `eventParamMap / eventTypeParam` | 按云端／边缘和模板配置；详情 hook 当前兼容两份参数。 |
| `objectIdAndInfoCodes / claasCode2objectIds` | 对象点位范围和分类对象范围；信息点范围不是主对象查询列。 |
| `withColumns` | 订阅封装没有支持；不能将模板、点位范围或消息点值转为主对象列。 |

订阅通过 SSEClient，服务前缀为 INTERFACE_PREFIX_MEOS_COMPUTE；其头部／连接行为按 SSEClient 处理，不套用普通 http.ts 请求体。依据：[订阅参数封装](../../src/components/hooks/useSinglePOSTSSEClient.js)、[SSE 连接及 urlQuery 处理](../../src/utils/SSEClient.js)。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

##### 现行 CLOUD_IOT_DATA_CHANGE 消息消费 · 主对象列及原通道映射待确认

| 字段或响应路径 | 明确消费用途 | 源码依据 |
| --- | --- | --- |
| `data[].objectId`、`data[].infoCode` | CLOUD_IOT_DATA_CHANGE 按二者建立批处理池键，将同对象同点的最新消息回填；原始消息对象整体保留。 | [SSE 消息处理](../../src/components/hooks/useResponsiveDockSSEHandle.js) |

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

先确认内部查询主对象和返回 DTO 的一级列映射，再仅为主对象第一层补列；不从分组、关联对象或信息点内部属性反推列集。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

cloudIotHandle 遍历 data[]，使用 objectId/infoCode 定位池并整体写入消息；点值、枚举等后续使用依具体信息点及模板，不能由通用写池推定每项都读取所有字段。EQUIPMENT_BUSINESS 仅确认订阅，无已核实消息字段。

原接口响应结构：原清单 CloudIotDataEvent／EquipmentBusiness；现行前端订阅 CLOUD_IOT_DATA_CHANGE／EQUIPMENT_BUSINESS，对应后端通道仍待确认。

#### 使用边界与实施说明

CloudIotDataEvent／EquipmentBusiness 在原清单中是后端推送线索，本仓库现行前端事件名不同，不能宣称对应已验证。没有为 dataValue、infoCode 或任何模板内部键建议 withColumns。传递 objectIdAndInfoCodes 是推送点位选择，不是对象一级列选择。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 第十二阶段 · 内部链路备查

| 接口／通道／链路 | 类型／方法 | 第一层字段建议 | 状态 |
| --- | --- | --- | --- |
| `DemandConfigGateway 聚合链` | INTERNAL | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 仅备查 |
| `ObjectInfoCodeGroupTask` | INTERNAL | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 仅备查 |
| `CommonServerEdge/Cloud · ControlConsoleStrategyServerEdge/Cloud` | INTERNAL | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 仅备查 |
| `ClientServerHandler.buildInteractiveConfig/queryRelation` | INTERNAL | 主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。 | 仅备查 |

### 需求管理空调自定义配置聚合

内部链路：`INTERNAL DemandConfigGateway 聚合链`。

需求管理空调自定义配置聚合（原清单内部链路，仅备查）

当前状态：仅备查；真实调用及一级查询范围待确认；原清单内部链路。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 需求管理空调自定义配置聚合（原清单内部链路，仅备查） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

这是原清单内部链路备查项，没有前端请求契约，不生成 HTTP 请求体。内部任务／服务参数未提供。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未建立此内部链路的前端直接消费证据；原清单后端结论保留在使用说明中，不生成字段名单。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

只能在对应内部主对象查询处确认第一层列；内部服务名、默认值转换结果和缓存字段不作为列名。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：需求管理空调自定义配置聚合（原清单内部链路，仅备查）

#### 使用边界与实施说明

原清单称 DemandConfigAirconditioningCustomServiceImpl 有2处未传列，可能影响配置默认值转换。此处不是可直接调用的前端接口；网关对外契约、模块入口、触发场景及原始列均需后端补充。不能借用壳配置页面或 /shellConfig/query 的参数与字段。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 风险事件缓存定时任务

内部链路：`INTERNAL ObjectInfoCodeGroupTask`。

风险事件缓存定时任务（原清单内部链路，仅备查）

当前状态：仅备查；真实调用及一级查询范围待确认；原清单内部链路。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 风险事件缓存定时任务（原清单内部链路，仅备查） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

这是原清单内部链路备查项，没有前端请求契约，不生成 HTTP 请求体。内部任务／服务参数未提供。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未建立此内部链路的前端直接消费证据；原清单后端结论保留在使用说明中，不生成字段名单。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

只能在对应内部主对象查询处确认第一层列；内部服务名、默认值转换结果和缓存字段不作为列名。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：风险事件缓存定时任务（原清单内部链路，仅备查）

#### 使用边界与实施说明

原清单称任务走 queryRiskEventList 链并影响缓存数据；周期、执行范围和输入参数未提供。它不属于用户页面操作触发，也不能据缓存间接影响确认某个前端消费字段。第五阶段风险接口同样缺少本仓库直接调用证据。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 云边内部服务链

内部链路：`INTERNAL CommonServerEdge/Cloud · ControlConsoleStrategyServerEdge/Cloud`。

云边内部服务链（原清单内部链路，仅备查）

当前状态：仅备查；真实调用及一级查询范围待确认；原清单内部链路。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 云边内部服务链（原清单内部链路，仅备查） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

这是原清单内部链路备查项，没有前端请求契约，不生成 HTTP 请求体。内部任务／服务参数未提供。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未建立此内部链路的前端直接消费证据；原清单后端结论保留在使用说明中，不生成字段名单。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

只能在对应内部主对象查询处确认第一层列；内部服务名、默认值转换结果和缓存字段不作为列名。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：云边内部服务链（原清单内部链路，仅备查）

#### 使用边界与实施说明

原清单说明内部服务被 meos-control-server 的边缘／SaaS 服务消费，间接支撑策略和风险事件接口。没有本仓库后端实现，不能为这些服务生成 HTTP 路径、请求体或第一层列集；应对照真实主对象查询逐处确认。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

### 已注释的内部调用（原清单）

内部链路：`INTERNAL ClientServerHandler.buildInteractiveConfig/queryRelation`。

已注释的内部调用（原清单）（原清单内部链路，仅备查）

当前状态：仅备查；真实调用及一级查询范围待确认；原清单内部链路。

#### 具体功能模块和页面入口

| 功能模块和入口 | 子功能及触发场景 | 依据 |
| --- | --- | --- |
| 已注释的内部调用（原清单）（原清单内部链路，仅备查） · 具体页面入口待确认 | 原清单提供功能分类；本仓库未建立本项直接调用、触发操作和响应消费链，不按名称推定页面。 | [接口影响清单](rwd-list-object-withcolumns.md) |

#### 当前传参详情

这是原清单内部链路备查项，没有前端请求契约，不生成 HTTP 请求体。内部任务／服务参数未提供。

未找到对应直接调用，无法确认真实请求体、公共参数或响应结构。

#### 已明确消费的字段

data 表示业务响应。直接读取的 DTO 第一层与主对象原始列分别确认；嵌套结构只记录消费，不作为 withColumns 补列依据。

未建立此内部链路的前端直接消费证据；原清单后端结论保留在使用说明中，不生成字段名单。

#### withColumns 第一层建议

主对象第一层作用范围及原始列映射待确认，不生成可复制字段数组。

只能在对应内部主对象查询处确认第一层列；内部服务名、默认值转换结果和缓存字段不作为列名。

仅针对当前内部查询主对象第一层，不递归筛选子结构。

#### 响应结构和使用边界

当前未建立本项的前端响应消费证据；不引用其他接口的字段替代。原清单的后端分析结论与前端核验分别记录。

原接口响应结构：已注释的内部调用（原清单）（原清单内部链路，仅备查）

#### 使用边界与实施说明

原清单称调用点第412行已注释、属于死代码并不影响接口。该行号属于后端清单，本仓库没有对应源码，未独立验证。仅备查，不新增页面入口、触发场景、消费字段或 withColumns 候选。

withColumns 只控制当前查询主对象记录的第一层字段，不递归控制 floors、spaces、children、relInfoCodeGroupConfigs、infoCodeList 等结构内部的内容。

## 页面归属补充

- 五个 dashboard 专用接口位于传统运行监控 `MonitoringDashboard → EchatsData → EchartMain` 链路。看板入口对路径末段 `AC/ACCI` 选择冷源图表，对其他路径走热源图表，因此不能把这五个接口直接归到新版 `/ACAC` 页面。环境品质 `co2Chart.vue` 中只有相同函数导入，未找到实际调用，不作为接入依据。
- 当前广泛挂载的 `BuildingFloorMapPopupTips` 使用 `queryEquipHoverInfo` 或 `listInfoCodeConfigsByObjectIdCommon`，不是 `queryEquipOrSpaceHoverInfo`。不能把所有关系图或地图 hover 都列为旧悬浮接口的使用模块。
- `EchartMain.vue` 内有一个同名 `getSystemRunningConditionInfo` 本地函数，实际调用 `loadSystemRunningParamWithHandling`，对应系统运行参数接口；不能据同名函数将看板这一调用归到 `queryInfoCodeConfigByObjectIds`。
- `views/test/RelationChartMemoryTest` 中还存在信息点配置查询的测试调用；测试页面与业务模块分别记录，不计作新增业务模块。

## 核对范围

本次只修改 HTML 和 Markdown，未修改业务 API，也未发起接口请求。未建立调用链的接口不虚构参数和消费字段；一级候选不包含策略计划、事件内部结构、关联对象或信息点内部路径。第五阶段事件 DTO 消费和底层主对象一级列映射分别记录；未找到直接调用的风险接口保留待确认状态。模块和真实调用分别确认，时间表固定策略和运行策略不因名称相近而混同。

补充核对：原清单第六至十二阶段均已收录；未找到调用、事件名映射未确认及内部链路备查明确分开。当前订阅和控制契约未擅自新增参数。

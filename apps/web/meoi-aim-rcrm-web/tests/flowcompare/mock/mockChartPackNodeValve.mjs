/* eslint-disable camelcase */
/**
 * 节点阀链路 + 打包节点（packNode）端点身份 —— 断言式回归锁数据
 *
 * 本文件为**手工构造**的最小回归用例（非 dump 抽取，mock-raw/ 无对应原始图），
 * 由 runPackNodeRegression.mjs 的「场景 D」消费；不注册进 runCompare（该场景修复后
 * 新旧口径必然不一致，属预期改善，用对拍会产生噪音）。
 *
 * 背景：打包节点在数据里是多个 ACZone 空间对象、但图上是一个节点。邻线收集
 * （getLinesByLinkObj）早已按打包节点整体展开，端点校验却曾用「对象 id 精确相等」，
 * 导致同节点内兄弟空间支线上的设备 / 水阀被误过滤。本用例覆盖其中最绕的一类组合：
 * **节点阀链路折叠出的逻辑线，其端点落在一个打包节点内部**。
 *
 * ── 图结构 ───────────────────────────────────────────────
 * 图节点(equipmentNodeVos)：
 *   PN：打包节点（compType='packNode'，dataObject.items = [Z1 大商业, Z2 影院]，
 *       图上显示为一个节点「空调控制分区 × 2」；注意 packNode 的 dataObject 无 id 字段）
 *   V ：节点型水阀 ACVVEO（独立 equipmentNode）
 * 小附件(passByVos)：D 分水器 ACGEDB、P1 泵 ACCHHP
 *
 * 拓扑：
 *   Z1 --L1-- V --L2-- P1       节点阀链路 → 折叠为逻辑线「Z1 ↔ P1」，途经阀 V
 *   Z2 --L3-- D                 源线（断言对象）
 *
 * ── 预期行为 ─────────────────────────────────────────────
 * 1) 链路折叠成功：L1/L2 的 nodeValveContext.topologyValid=true，
 *    effectiveFromId='Z1'、effectiveToId='P1'、nodeValveObjs=[V]；
 *    折叠出的逻辑线端点为 Z1 / P1（Z1 是打包节点成员）。
 * 2) L3（Z2 → D，方向 T ⇒ A=D、B=Z2）的 fromB 路径应命中该逻辑线 ——
 *    逻辑线端点 Z1 与 L3 端点 Z2 同属打包节点 PN，按端点身份视为同一端点，
 *    于是 L3 的候选泵包含 P1。
 *
 * 回归意义（修复前 vs 修复后）：
 *   修复前：规则2 的 isFromB 用对象 id 比较（Z1 ≠ Z2）⇒ 逻辑线被剔除 ⇒ L3 候选泵为空；
 *   修复后：按端点身份匹配 ⇒ L3 候选泵为 [P1]。
 * 参见 tests/flowcompare/README.md「打包节点端点身份」一节。
 */

/** 构造 equipmentNodeVos 条目（独立图节点） */
const mkEquipNode = (id, classCode, objType = 'equipment') => ({
    id: `eq-${id}`,
    compType: 'equipmentNode',
    dataObject: { id, classCode, objType, localName: `${id}-${classCode}` }
});

/** 构造 passByVos 条目（小附件，非独立节点） */
const mkPassBy = (id, classCode, objType = 'equipment') => ({
    id: `pb-${id}`,
    compType: 'equipmentNode',
    dataObject: { id, classCode, objType, localName: `${id}-${classCode}` }
});

/** 构造打包节点（dataObject 只含 localName + items，与真实 dump 一致） */
const mkPackNode = (nodeId, items, localName) => ({
    id: nodeId,
    compType: 'packNode',
    dataObject: { localName, items }
});

/** 构造 lineVos 条目（管线） */
const mkLine = (
    id,
    objFrom,
    objTo,
    { graphCode = 'ChillWaterLoop', relCode = 'Supply', reverse = 'F', passBys = [] } = {}
) => ({
    id,
    dataObject: { objFrom, objTo, graphCode, relCode },
    dataObjectAll: [{ objFrom, objTo, reverse }],
    ...(passBys.length ? { passBys } : {})
});

const chartData = {
    passByVos: [mkPassBy('D', 'ACGEDB'), mkPassBy('P1', 'ACCHHP')],
    groupVos: [],
    equipmentNodeVos: [
        mkPackNode(
            'eq-PN',
            [
                { id: 'Z1', classCode: 'ACZone', objType: 'space', localName: '大商业' },
                { id: 'Z2', classCode: 'ACZone', objType: 'space', localName: '影院' }
            ],
            '空调控制分区 × 2'
        ),
        mkEquipNode('V', 'ACVVEO')
    ],
    lineVos: [
        mkLine('L1', 'Z1', 'V'), // 链路第一段：从 Z1 流出
        mkLine('L2', 'V', 'P1'), // 链路第二段：流向泵 P1
        mkLine('L3', 'Z2', 'D', { reverse: 'T' }) // 源线：Z2 → 分水器（方向 T ⇒ A=D、B=Z2）
    ]
};

export default chartData;
export { chartData };

/* eslint-disable camelcase */
/**
 * 打包节点（packNode）端点身份 —— 断言式回归锁数据（手工构造，不依赖任何真实图纸 dump）
 *
 * 由 runPackNodeRegression.mjs 的「场景 A/B/C」消费；不注册进 runCompare
 * （该行为修复后新旧口径必然不一致，属预期改善，用对拍会产生噪音）。
 *
 * 背景：打包节点在数据里是多个 ACZone 空间对象、但图上是一个节点。邻线收集
 * （getLinesByLinkObj）早已按打包节点整体展开，端点校验却曾用「对象 id 精确相等」，
 * 导致同节点内兄弟空间支线上的水阀 / 水泵被误过滤。
 *
 * 三个最小场景（每个场景一个独立 chartData，避免互相干扰）：
 *   A/B 公共阀（chartPackNodeValveShare）：Z1 供货支管上的阀与 Z2 回水支管上的阀
 *        应互为对方的「to A / from B 路径共同阀」；
 *   C   找泵（chartPackNodePump）：兄弟空间 Z2 支线所连的泵应进入 Z1 支线的候选泵
 *        （规则2 需按端点身份穿透到兄弟空间）。
 *
 * ── 图结构（各场景共用）─────────────────────────────────
 *   PN：打包节点（compType='packNode'，dataObject.items = [Z1 大商业, Z2 影院]，
 *       图上显示为一个节点「空调控制分区 × 2」；packNode 的 dataObject 无 id 字段）
 *   分水器 D(ACGEDB)、集水器 C(ACGECL)、泵 P2(ACCHHP)、管阀 V1/V5(ACVVEO) 均为小附件
 */

/** 构造 equipmentNodeVos 条目（独立图节点） */
const mkEquipNode = (id, classCode, objType = 'equipment') => ({
    id: `eq-${id}`,
    compType: 'equipmentNode',
    dataObject: { id, classCode, objType, localName: `${id}-${classCode}` }
});

/** 构造 passByVos 条目（小附件，非独立节点） */
const mkPassBy = (id, classCode, objType = 'equipment', localName) => ({
    id: `pb-${id}`,
    compType: 'equipmentNode',
    dataObject: { id, classCode, objType, localName: localName || `${id}-${classCode}` }
});

/** 构造打包节点（dataObject 只含 localName + items，与真实 dump 一致） */
const mkPackNode = (nodeId, items, localName) => ({
    id: nodeId,
    compType: 'packNode',
    dataObject: { localName, items }
});

/** 构造 lineVos 条目（管线），passBys 为可选的小附件 ID 数组 */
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

/** 打包节点（两个空间：Z1 大商业 / Z2 影院） */
const packNodeOf = () =>
    mkPackNode(
        'eq-PN',
        [
            { id: 'Z1', classCode: 'ACZone', objType: 'space', localName: '大商业' },
            { id: 'Z2', classCode: 'ACZone', objType: 'space', localName: '影院' }
        ],
        '空调控制分区 × 2'
    );

// ============================================================
// 场景 A/B：公共阀按「打包节点整体」查找（双向对称）
//
//   Z1 --L1--> 分水器 D   [Supply]  途经阀 V1（方向 T ⇒ A=D、B=Z1）
//   Z2 --L2--> 集水器 C   [Return]  途经阀 V5（方向 F ⇒ A=Z2、B=C）
//   C  --L3--> 泵 P3      [Return]  （给规则3 一条“能找到泵”的路径）
//
// 注意：L3 是必需的 —— 否则本图“需判泵却找不到任何泵”，会触发 needPumpButNone
// 把整条线的条件短路为空，导致公共阀断言无法观察（实测踩过）。
//
// 预期：
//   - L1 的 fromB 路径 = [L2]（兄弟空间支线）⇒ 公共阀含 V5；
//   - L2 的 toA  路径 = [L1]（兄弟空间支线）⇒ 公共阀含 V1。
// 修复前：isFromB / targetId 用对象 id 比较（Z2 ≠ Z1）⇒ 两条互相看不到，各自的公共阀为空。
// ============================================================
const chartPackNodeValveShare = {
    passByVos: [
        mkPassBy('D', 'ACGEDB'),
        mkPassBy('C', 'ACGECL'),
        mkPassBy('P3', 'ACCHHP'),
        mkPassBy('V1', 'ACVVEO', 'equipment', '1#电动通断水阀'),
        mkPassBy('V5', 'ACVVEO', 'equipment', '5#电动通断水阀')
    ],
    groupVos: [],
    equipmentNodeVos: [packNodeOf()],
    lineVos: [
        mkLine('L1', 'Z1', 'D', { relCode: 'Supply', reverse: 'T', passBys: ['V1'] }),
        mkLine('L2', 'Z2', 'C', { relCode: 'Return', reverse: 'F', passBys: ['V5'] }),
        mkLine('L3', 'C', 'P3', { relCode: 'Return', reverse: 'F' })
    ]
};

// ============================================================
// 场景 C：找泵需穿透到兄弟空间支线（规则2）
//
//   Z1 --L1--> 分水器 D   [Supply]（方向 T ⇒ A=D、B=Z1）
//   Z2 --L2--> 泵 P2      [Return]（方向 F ⇒ 从 Z2 流出）
//
// 预期：L1 的候选泵包含 P2。
// 修复前：fromB 侧按对象 id 比较 ⇒ 规则2 看不到 L2；规则3/4 亦不适用 ⇒ 候选泵为空。
// （注：修复后规则2 命中会短路规则3/4，属既有设计，故此处只断言"包含 P2"。）
// ============================================================
const chartPackNodePump = {
    passByVos: [mkPassBy('D', 'ACGEDB'), mkPassBy('P2', 'ACCHHP')],
    groupVos: [],
    equipmentNodeVos: [packNodeOf()],
    lineVos: [
        mkLine('L1', 'Z1', 'D', { relCode: 'Supply', reverse: 'T' }),
        mkLine('L2', 'Z2', 'P2', { relCode: 'Return', reverse: 'F' })
    ]
};

// ============================================================
// 场景 E：兄弟支线是双向线（enableDir === BOTH）+ 打包节点
//
//   Z1 --L1--> 分水器 D   [Supply]（普通方向 F）
//   Z2 --L2--> 泵 P2      [Return]  途经阀 V5，且 dataObjectAll 有 T/F 两个 reverse
//                                  ⇒ L2 的 enableDir = BOTH
//
// 预期：L1 的条件含 V5（兄弟支线 L2 是双向线，须经 BOTH 分支纳入 toA 路径）。
//
// 为什么单列：findToFromLines 里 `enableDir === FLOW_DIRS.BOTH` 走的是**另一条代码路径**
// （直接判 `srcId === theLineInfo.toId || srcId === theLineInfo.fromId`，不推导 targetId），
// 且判断的是**被遍历邻线**的 enableDir（与源线方向无关）；该分支历史上曾被漏改。
//
// 构造要点（踩过坑）：
//   1) 想造出 enableDir=BOTH，dataObjectAll 必须有**多个不同**的 reverse；
//   2) 但线的两端若命中 `getACZone2WaterCollector`（ACZone ↔ 分水器/集水器），
//      该函数会 clear 掉方向集合并强制单向 —— 所以这里让兄弟支线连**泵**而不是集水器。
// ============================================================
const chartPackNodeBoth = {
    passByVos: [
        mkPassBy('D', 'ACGEDB'),
        mkPassBy('P2', 'ACCHHP'),
        mkPassBy('V5', 'ACVVEO', 'equipment', '5#电动通断水阀')
    ],
    groupVos: [],
    equipmentNodeVos: [packNodeOf()],
    lineVos: [
        mkLine('L1', 'Z1', 'D', { relCode: 'Supply', reverse: 'F' }),
        {
            id: 'L2',
            dataObject: { objFrom: 'Z2', objTo: 'P2', graphCode: 'ChillWaterLoop', relCode: 'Return' },
            dataObjectAll: [
                { objFrom: 'Z2', objTo: 'P2', reverse: 'T' },
                { objFrom: 'Z2', objTo: 'P2', reverse: 'F' }
            ],
            passBys: ['V5']
        }
    ]
};

export { chartPackNodeValveShare, chartPackNodePump, chartPackNodeBoth };
export default chartPackNodeValveShare;

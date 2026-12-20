/* eslint-disable camelcase */
/**
 * 节点型水阀（ACVVEO / ACVVEJ）独立测试场景
 *
 * 本文件手工构造 6 个最小拓扑，专门 exercise lineFlowAutoAnalysis 中的
 * prepareNodeValveContexts / prepareNodeValveVirtualRelations / collectPumpOptionsForConditions。
 *
 * 数据结构约定（与真实图数据对齐）：
 *   - equipmentNodeVos：图节点（设备、分水器、集水器、泵、节点阀等），构成图拓扑
 *   - passByVos：小附件（内联阀、传感器等），通过 lineVos.passBys 字段关联到线上，不是独立节点
 *   - groupVos：分组节点
 *   - lineVos：管线，objFrom/objTo 引用 equipmentNodeVos 中的节点 ID，
 *              passBys 引用 passByVos 中的小附件 ID
 *
 * 场景一览：
 *   A: 基础穿透 —— 单阀介于两设备之间，effectiveFromId=A, effectiveToId=B
 *   B: 链式穿透 —— 双阀串联（V1+V2），两个阀都在 nodeValveObjs 中
 *   C: 拓扑失败 —— 阀 V 有 3 条连线，topologyValid=false
 *   D: 方向连续性 —— 双阀链路，验证 directionValidMap.DEFAULT=true
 *   E: 情况9隔离 —— 阀 V 为内联小附件（passByVos），关联情况9线段，不被识别为节点阀
 *   F: 泵路径方案 —— 阀 V 介于分水器/集水器之间，验证虚拟泵路径 option 含 V+P1+P2
 */

// ---- 通用 helper ----

/** 构造 equipmentNodeVos 条目（图节点） */
const mkEquipNode = (id, classCode, objType = 'equipment') => ({
    id: `eq-${id}`,
    compType: 'equipmentNode',
    dataObject: { id, classCode, objType, localName: `${id}-${classCode}` }
});

/** 构造 passByVos 条目（小附件） */
const mkPassBy = (id, classCode, objType = 'equipment') => ({
    id: `pb-${id}`,
    compType: 'equipmentNode',
    dataObject: { id, classCode, objType, localName: `${id}-${classCode}` }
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

// ============================================================
// A: 基础穿透（单阀）
//
// 图节点(equipmentNodeVos)：P1(泵), A(分水器), V(ACVVEO节点阀), B(集水器), P2(泵)
// 小附件(passByVos)：无
//
// 拓扑：P1 --L1-- A --L2-- V --L3-- B --L4-- P2
// 预期：
//   - L2 / L3 的 nodeValveContext.topologyValid = true
//   - effectiveFromId = 'A', effectiveToId = 'B'
//   - nodeValveObjs = [V], lineIds 包含 L2、L3
// ============================================================
const chartNV_Basic = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('P1', 'ACCCOP'),
        mkEquipNode('A', 'ACGEDB'),
        mkEquipNode('V', 'ACVVEO'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('P2', 'ACCCOP')
    ],
    lineVos: [mkLine('L1', 'P1', 'A'), mkLine('L2', 'A', 'V'), mkLine('L3', 'V', 'B'), mkLine('L4', 'B', 'P2')]
};

// ============================================================
// B: 链式穿透（双阀串联）
//
// 图节点：P1, A(分水器), V1(ACVVEO), V2(ACVVEJ), B(集水器), P2
// 小附件：无
//
// 拓扑：P1 --L1-- A --L2-- V1 --L3-- V2 --L4-- B --L5-- P2
// 预期：
//   - L2 / L3 / L4 的 nodeValveContext.topologyValid = true
//   - nodeValveObjs = [V1, V2]（walk 经过两个阀都收集）
//   - lineIds = [L2, L3, L4]
//   - effectiveFromId = 'A', effectiveToId = 'B'
// ============================================================
const chartNV_Chain = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('P1', 'ACCCOP'),
        mkEquipNode('A', 'ACGEDB'),
        mkEquipNode('V1', 'ACVVEO'),
        mkEquipNode('V2', 'ACVVEJ'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('P2', 'ACCCOP')
    ],
    lineVos: [
        mkLine('L1', 'P1', 'A'),
        mkLine('L2', 'A', 'V1'),
        mkLine('L3', 'V1', 'V2'),
        mkLine('L4', 'V2', 'B'),
        mkLine('L5', 'B', 'P2')
    ]
};

// ============================================================
// C: 拓扑失败 —— 阀 V 有 3 条直连线
//
// 图节点：A(分水器), V(ACVVEO), B(集水器), P1(泵)
// 小附件：无
//
// 拓扑：A --L1-- V --L2-- B
//                 |
//                L3
//                 |
//               P1
// 预期：
//   - L1 / L2 / L3 的 nodeValveContext.topologyValid = false
//   - invalidReason 包含 "直连线数不等于2"
// ============================================================
const chartNV_TopoFail3 = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('A', 'ACGEDB'),
        mkEquipNode('V', 'ACVVEO'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('P1', 'ACCCOP')
    ],
    lineVos: [mkLine('L1', 'A', 'V'), mkLine('L2', 'V', 'B'), mkLine('L3', 'V', 'P1')]
};

// ============================================================
// D: 方向连续性（双阀链路 directionValidMap）
//
// 图节点：P1, A(分水器), V1(ACVVEO), V2(ACVVEO), B(集水器)
// 小附件：无
//
// 拓扑：P1 --L1-- A --L2-- V1 --L3-- V2 --L4-- B
// 所有线 defaultDir='F'（正向），链路方向：
//   V1: L2 流入(A→V1)，L3 流出(V1→V2) → 连续
//   V2: L3 流入(V1→V2)，L4 流出(V2→B) → 连续
// 预期：directionValidMap.DEFAULT = true
// ============================================================
const chartNV_DirContinuous = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('P1', 'ACCCOP'),
        mkEquipNode('A', 'ACGEDB'),
        mkEquipNode('V1', 'ACVVEO'),
        mkEquipNode('V2', 'ACVVEO'),
        mkEquipNode('B', 'ACGECL')
    ],
    lineVos: [mkLine('L1', 'P1', 'A'), mkLine('L2', 'A', 'V1'), mkLine('L3', 'V1', 'V2'), mkLine('L4', 'V2', 'B')]
};

// ============================================================
// E: 情况9隔离 —— 阀 V 为内联小附件，关联情况9线段，不被识别为节点阀
//
// 图节点(equipmentNodeVos)：HE(换热器), A(分水器), WSGEMH(市政热力接驳点)
// 小附件(passByVos)：V(ACVVEO内联阀) —— 附着在 L2 上
//
// 拓扑：
//   L_sit9: HE --(情况9)--> WSGEMH   (simulation9Type=1)
//   L2:     HE --[V(passBy)]--> A     (V 为内联阀，不是图节点)
//   L3:     A --> WSGEMH
//
// V 是 passByVos 中的小附件，不是 equipmentNodeVos 中的图节点，
// 因此 isStandaloneNodeValve(V) = false（V 不在 standaloneEquipmentNodeIds 中）。
// V 作为普通内联通断阀处理（onOffPassByObjs）。
//
// 预期：
//   - 所有线无 nodeValveContext（V 不是独立节点阀）
//   - L2 的 onOffPassByObjs 包含 V
// ============================================================
const chartNV_Situation9 = {
    passByVos: [mkPassBy('V', 'ACVVEO')],
    groupVos: [],
    equipmentNodeVos: [mkEquipNode('HE', 'ACGEHE'), mkEquipNode('A', 'ACGEDB'), mkEquipNode('WSGEMH', 'WSGEMH')],
    lineVos: [
        // 情况9线段：换热器 → 市政热力接驳点（reverse='T' 即 HE→WSGEMH）
        {
            id: 'L_sit9',
            dataObject: { objFrom: 'HE', objTo: 'WSGEMH', graphCode: 'ChillWaterLoop', relCode: 'Supply' },
            dataObjectAll: [{ objFrom: 'HE', objTo: 'WSGEMH', reverse: 'T' }]
        },
        // HE → A，V 为内联阀小附件
        mkLine('L2', 'HE', 'A', { passBys: ['V'] }),
        mkLine('L3', 'A', 'WSGEMH')
    ]
};

// ============================================================
// F: 泵路径方案 —— 节点阀虚拟邻接 + findAdditionalPumpFlowOptions
//
// 图节点：P1(泵), A(分水器), V(ACVVEO节点阀), B(集水器), P2(泵)
// 小附件：无
//
// 拓扑：P1 --L1-- A --L2-- V --L3-- B --L4-- P2
//
// 预期：
//   - nodeValveContext.topologyValid = true, effectiveFromId='A', effectiveToId='B'
//   - V 作为 selfValve 出现在所有 groups 的 conditions 中
//   - pumpGroups 包含 [V+P1] 和 [V+P2] 两个选项（V 为公共条件，P1/P2 为泵选项）
// ============================================================
const chartNV_PumpPath = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('P1', 'ACCCOP'),
        mkEquipNode('A', 'ACGEDB'),
        mkEquipNode('V', 'ACVVEO'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('P2', 'ACCCOP')
    ],
    lineVos: [mkLine('L1', 'P1', 'A'), mkLine('L2', 'A', 'V'), mkLine('L3', 'V', 'B'), mkLine('L4', 'B', 'P2')]
};

// ============================================================
// G: 规则2 穿透节点阀找泵（to A）—— “泵在节点阀之后”回归锁
//
// 图节点：A(非泵设备), B(集水器), a1(泵), b1(泵), V(ACVVEO节点阀), C(非泵设备)
//
// 拓扑：
//   S : A -> B                        （当前线）
//   a : a1 -> A                       （to A，对侧直接是泵 a1）
//   b : b1 -Lb1- V -Lb2- A            （to A，对侧是节点阀，穿透后是泵 b1）
//   c : C -> A                        （to A，对侧不是泵）
//
// 期望（方案级口径）：S = [a1] OR ([V] AND [b1])
//   - a1 直连 A，路径上无阀 -> a1 单独开即可；
//   - b1 在节点阀之后 -> V 是“节点阀路径方案”的私有条件，必须同时开；
//   - V 不得提为全局条件（否则会过度约束 a1：变成 [V∧a1]）。
// 历史：穿透缺失时只能找到 a1；仅按“公共阀共同存在”口径时 V 会被丢弃（欠约束）。
// ============================================================
const chartNV_Rule2Penetrate = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('A', 'ACCCCC'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('a1', 'ACCCOP'),
        mkEquipNode('b1', 'ACCCOP'),
        mkEquipNode('V', 'ACVVEO'),
        mkEquipNode('C', 'ACCCCC')
    ],
    lineVos: [
        mkLine('S', 'A', 'B'),
        mkLine('a', 'a1', 'A'),
        mkLine('Lb1', 'b1', 'V'),
        mkLine('Lb2', 'V', 'A'),
        mkLine('c', 'C', 'A')
    ]
};

// ============================================================
// H: 规则2 方向过滤（穿透后仍只认“to A / from B”）
//
// 拓扑：
//   S  : A -> B                          （当前线，B 为集水器）
//   N1 : P1 -L1a- V1 -L1b- A             （穿阀后 P1 -> A ⇒ 流入 A，命中 isToA）
//   N2 : A -L2a- V2 -L2b- P2             （穿阀后 A -> P2 ⇒ 从 A 外流，应被过滤）
//
// 期望：S 的候选泵只含 P1（P2 被方向过滤）；
//       方案私有节点阀：P1 必须与 V1 同时开才可流（P1 开、V1 关 -> 不可流）；
//       “仅 P2 开”S 不可流。
// ============================================================
const chartNV_Rule2Direction = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('A', 'ACCCCC'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('P1', 'ACCCOP'),
        mkEquipNode('V1', 'ACVVEO'),
        mkEquipNode('P2', 'ACCCOP'),
        mkEquipNode('V2', 'ACVVEO')
    ],
    lineVos: [
        mkLine('S', 'A', 'B'),
        mkLine('N1a', 'P1', 'V1'),
        mkLine('N1b', 'V1', 'A'),
        mkLine('N2a', 'A', 'V2'),
        mkLine('N2b', 'V2', 'P2')
    ]
};

// ============================================================
// I: 规则1（共同泵）两侧都在节点阀之后
//
// 拓扑：A -L1- V1 -L2- P -L3- V2 -L4- B      （S : A -> B）
// 折叠：逻辑边(A—P)[V1] + 逻辑边(P—B)[V2]
//
// 期望：规则1 通过虚拟邻接看到 P 同时是 A、B 的邻接泵 -> S 的条件含 P；
//       两侧通路的节点阀是方案私有条件：S = [P] AND [V1] AND [V2]。
// 修复前：① 原始邻接下 A 的邻接是 V1，共同泵求交失败 -> 找不到 P；
//        ② 只带泵不带路径阀时 V1/V2 会被丢弃。
// ============================================================
const chartNV_SharedPumpBehindValves = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('A', 'ACGEDB'),
        mkEquipNode('V1', 'ACVVEO'),
        mkEquipNode('P', 'ACCCOP'),
        mkEquipNode('V2', 'ACVVEO'),
        mkEquipNode('B', 'ACGECL')
    ],
    lineVos: [
        mkLine('S', 'A', 'B'),
        mkLine('L1', 'A', 'V1'),
        mkLine('L2', 'V1', 'P'),
        mkLine('L3', 'P', 'V2'),
        mkLine('L4', 'V2', 'B')
    ]
};

// ============================================================
// J: 链式双阀穿透（规则2，穿阀后流入 A）
//
// 拓扑：S : A -> B(集水器)；P -L1- V1 -L2- V2 -L3- A
// 折叠：逻辑边(P—A)[V1, V2]
//
// 期望：S 的候选泵含 P；且 V1/V2 作为该“to A”路径的途经阀，
//       因该路径是唯一的 to A 路径而成为公共阀（符合“共同存在”原始语义）。
// 方案私有节点阀与全局公共阀去重后不重复输出，故 S 的输出与“仅公共阀”口径一致。
// ============================================================
const chartNV_ChainPumpBehindValves = {
    passByVos: [],
    groupVos: [],
    equipmentNodeVos: [
        mkEquipNode('A', 'ACCCCC'),
        mkEquipNode('B', 'ACGECL'),
        mkEquipNode('P', 'ACCCOP'),
        mkEquipNode('V1', 'ACVVEO'),
        mkEquipNode('V2', 'ACVVEJ')
    ],
    lineVos: [mkLine('S', 'A', 'B'), mkLine('L1', 'P', 'V1'), mkLine('L2', 'V1', 'V2'), mkLine('L3', 'V2', 'A')]
};

export {
    chartNV_Basic,
    chartNV_Chain,
    chartNV_TopoFail3,
    chartNV_DirContinuous,
    chartNV_Situation9,
    chartNV_PumpPath,
    chartNV_Rule2Penetrate,
    chartNV_Rule2Direction,
    chartNV_SharedPumpBehindValves,
    chartNV_ChainPumpBehindValves
};

export default {
    chartNV_Basic,
    chartNV_Chain,
    chartNV_TopoFail3,
    chartNV_DirContinuous,
    chartNV_Situation9,
    chartNV_PumpPath,
    chartNV_Rule2Penetrate,
    chartNV_Rule2Direction,
    chartNV_SharedPumpBehindValves,
    chartNV_ChainPumpBehindValves
};

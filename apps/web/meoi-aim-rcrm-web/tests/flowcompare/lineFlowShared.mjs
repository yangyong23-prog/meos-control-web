/**
 * 管道流动 —— 领域常量与口径 单源模块（JS 树）
 *
 * 收敛 lineFlowAutoAnalysis / lineFlowEvaluator / useLineFlow_PipelineFlow / utils
 * 之间重复定义的工况范围、阀类型、infoCode 映射等公共常量与口径，避免多份拷贝漂移。
 *
 * 与 meoi-aim-rcrm-web/tests/flowcompare/lineFlowShared.mjs 保持字节一致（由 checkSync.mjs 校验）：
 * 本文件由工程 JS 树编译消费；.mjs 同内容副本供 tests/flowcompare 的 node 对拍消费。
 */

// 工况属性有效范围：线的 coldStorageCondition 命中 1.1~1.5 才视为“带工况属性线”。
export const OPERATING_CONDITION_ATTRIBUTES_SCOPE = ['1.1', '1.2', '1.3', '1.4', '1.5'];

// 电动通断水阀 / 电动调节水阀（命名沿用历史拼写 VLAUE，勿顺手修正，以免与根应用基线及对拍副本产生 diff 噪音）
export const ON_OFF_VLAUE_CLASSCODE = 'ACVVEO';
export const REGULATING_VLAUE_CLASSCODE = 'ACVVEJ';

// 受控对象类型 → IOT 信息点编码
export const PASS_BY_INFOCODES = {
    ON_OFF: 'switchStatus',
    REGULATING: 'opening',
    EQUIP_GROUP_RUN: 'groupEquipRuningNum',
    RUN_STATUS: 'runStatus'
};

// 泵组对象类型
export const OBJ_TYPE_EQUIPGROUP = 'equipGroup';

// 流动方向枚举，from -> to 是 F
export const FLOW_DIRS = {
    F: 'F',
    T: 'T',
    BOTH: 'BOTH'
};

// 默认工况 key
export const DEFAULT_MODE = 'DEFAULT';

// 管道流动支持的管网类型（graphCode）与泵查找用的管网类型
export const DEFAULT_LINE_TYPES_IN_PAIRS = [
    { graphCode: 'CoolingWaterLoop' },
    { graphCode: 'ChillWaterLoop' },
    { graphCode: 'BuriedWaterNetwork' },
    { graphCode: 'HeatWaterLoop' },
    { graphCode: 'SteamHeatingPipes' },
    { graphCode: 'MechForArch' },
    { graphCode: 'GlycolNetwork' },
    { graphCode: 'ModeGlycolLoop' }
];

export const DEFAULT_GRAPH_CODE_FOR_PUMPS = [
    'ChillWaterLoop',
    'CoolingWaterLoop',
    'BuriedWaterNetwork',
    'HeatWaterLoop',
    'SteamHeatingPipes',
    'MechForArch',
    'GlycolNetwork',
    'ModeGlycolLoop'
];

export const DEFAULT_PUMP_CLASS_CODES = [
    'ACCHCH',
    'ACGEFP',
    'ACCISP',
    'ACCCOP',
    'ACCHHP',
    'ACCCCP',
    'ACCCGP',
    'ACCGP',
    'ACCPC',
    'ACOPC'
];

/**
 * 由受控对象（{classCode, objType}）推导其 IOT 信息点编码，口径唯一：
 * 调节阀(ACVVEJ) → opening；通断阀(ACVVEO) → switchStatus；
 * 泵组(equipGroup) → groupEquipRuningNum；其余设备 → runStatus。
 * 求值端 isDeviceOpened、订阅收集 collectSubscribedInfoCodes 与对拍脚本必须共用本函数，
 * 避免“订阅了 A、求值读 B”的静默错配。
 */
export const infoCodeOfConditionObject = obj => {
    if (!obj) return '';
    if (obj.classCode === REGULATING_VLAUE_CLASSCODE) return PASS_BY_INFOCODES.REGULATING;
    if (obj.classCode === ON_OFF_VLAUE_CLASSCODE) return PASS_BY_INFOCODES.ON_OFF;
    if (obj.objType === OBJ_TYPE_EQUIPGROUP) return PASS_BY_INFOCODES.EQUIP_GROUP_RUN;
    return PASS_BY_INFOCODES.RUN_STATUS;
};

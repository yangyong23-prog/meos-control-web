/**
 * 管道流动 —— 统一条件模型求值器
 *
 * 消费侧（运行时）专用：根据 lineFlowAutoAnalysis.js 产出的 ruleGroup 统一模型，
 * 结合 IOT 实时值判断某条线在某一工况下是否流动。
 *
 * 本模块不包含“选哪些条件对象”的逻辑（那部分已在静态分析中完成），
 * 只负责：根据条件里的 deviceId + classCode 选 infoCode（口径收敛于 ./lineFlowShared），
 * 读取 IOT 值，按“组间 OR、条件 AND、ALL_ON/ANY_ON”求出最终结果。
 */

import {
    FLOW_DIRS,
    OPERATING_CONDITION_ATTRIBUTES_SCOPE,
    PASS_BY_INFOCODES,
    infoCodeOfConditionObject
} from './lineFlowShared';

// 判断单个设备是否打开（infoCode 取共享单源口径，再按信息点语义比较取值）
const isDeviceOpened = (obj, ctx) => {
    if (!obj || !obj.id) return false;
    const infoCode = infoCodeOfConditionObject(obj);
    const value = ctx.getIotData(obj.id, infoCode)?.dataValue;
    if (infoCode === PASS_BY_INFOCODES.REGULATING) {
        // 调节水阀：开度 >= 开启阈值
        return Number(value ?? 0) >= (ctx.openingThreshold?.value ?? 0);
    }
    if (infoCode === PASS_BY_INFOCODES.EQUIP_GROUP_RUN) {
        // 泵组：组内设备运行数量 >= 1
        return Number(value ?? 0) >= 1;
    }
    // 通断水阀 switchStatus / 普通设备 runStatus：值为 '1' 即开
    return value === '1';
};

// 对一组设备按 ALL_ON / ANY_ON 求值
const evaluateDeviceIds = (deviceIds, activationMode, ctx) => {
    if (!deviceIds?.length) return true;
    const objs = deviceIds.map(id => ctx.getObjById?.(id)).filter(Boolean);
    if (activationMode === 'ANY_ON') {
        return objs.some(obj => isDeviceOpened(obj, ctx));
    }
    return objs.length > 0 && objs.every(obj => isDeviceOpened(obj, ctx));
};

/**
 * 对某线某工况的 ruleGroup 求值。
 * @param {Object} lineInfo 静态 lineInfo（含 hasOperatingCondition/conditionMapDir/defaultDir/flowRulesByMode 等）
 * @param {String|null} currentOperatingCondition 当前工况，'1.1'~'1.5' 或 null/''（无工况）
 * @param {Object} ctx 求值上下文：{ getIotData, getObjById, getLineObjById, openingThreshold }
 * @returns {{ needFlow:boolean, direction:String|null, mismatchedCond:boolean }}
 */
export const evaluateLineFlow = (lineInfo, currentOperatingCondition, ctx) => {
    if (!lineInfo) {
        return { needFlow: false, direction: null, mismatchedCond: false };
    }

    const isCurCondValid = OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(currentOperatingCondition);
    const { hasOperatingCondition, conditionMapDir, defaultDir, flowRulesByMode } = lineInfo;
    let direction = conditionMapDir?.[currentOperatingCondition] || defaultDir;
    let mismatchedCond = hasOperatingCondition && isCurCondValid && !conditionMapDir?.[currentOperatingCondition];

    // 匹配当前工况下的规则组
    const modeKey = hasOperatingCondition && currentOperatingCondition ? String(currentOperatingCondition) : 'DEFAULT';
    const rule = flowRulesByMode?.[modeKey] ?? (hasOperatingCondition ? null : flowRulesByMode?.DEFAULT);

    // 有工况但当前工况无效 → 不流动
    if (hasOperatingCondition && !isCurCondValid) {
        return { needFlow: false, direction, mismatchedCond: true };
    }
    if (!rule) {
        return { needFlow: false, direction, mismatchedCond };
    }
    if (Array.isArray(rule.groups) && rule.groups.length === 0) {
        return { needFlow: false, direction, mismatchedCond };
    }
    // 单方向校准
    // eslint-disable-next-line prefer-destructuring
    if (rule.direction) direction = rule.direction;

    const needFlow = evaluateGroups(rule.groups, ctx);
    return { needFlow, direction, mismatchedCond };
};

// 组间 OR
const evaluateGroups = (groups, ctx) => {
    if (!Array.isArray(groups)) return false;
    if (!groups.length) return false;
    return groups.some(group => {
        // 无条件的组：直接可流动
        if (group.unconditional === true) return true;
        // 依赖其他线的组：依赖线中任一可流动即可
        if (group.lineDependenceIds?.length) {
            return ctx.isAnyDependenceLineFlowing?.(group.lineDependenceIds) ?? false;
        }
        // 有 resolved:false 的无效规则组：不可流动
        if (group.resolved === false) return false;
        // 组内条件 AND
        const conditions = Array.isArray(group.conditions) ? group.conditions : [];
        return conditions.every(condition => {
            const activationMode = condition.activationMode || 'ALL_ON';
            return evaluateDeviceIds(condition.deviceIds, activationMode, ctx);
        });
    });
};

export const FLOW_DIRS_EVALUATOR = FLOW_DIRS;
export default evaluateLineFlow;

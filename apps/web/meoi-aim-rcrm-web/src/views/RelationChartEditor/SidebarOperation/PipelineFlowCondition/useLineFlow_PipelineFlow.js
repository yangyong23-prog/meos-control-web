/**
 * 新 parser —— useLineFlow_PipelineFlow
 *
 * 替代（弃用保留）useLineFlow_关系图编辑器.js。
 * 内部组合：
 *   - lineFlowAutoAnalysis  ：统一静态分析（不读 IOT），产出按“线×工况”的 ruleGroup
 *   - lineFlowEvaluator     ：运行时求值器（注入 getIotData）
 *
 * 设计意图（本 hook 同时服务两类场景）：
 *   - 编辑侧（index.vue）：只消费静态分析产出的 ruleGroup（prepareLineFlow / getLineFlowModes /
 *     analyzeOriginalFlowConditions），不读 IOT（getIotData 注入 () => null），也不调用
 *     evaluateLine / bindLineEffect —— 编辑场景无需实时求值。
 *   - 运行时消费侧：evaluateLine / collectSubscribedInfoCodes 是为下一步替换根应用
 *     src/views/System/shared/RelationChart/hooks/useLineFlow.js 预留的入口（届时把本目录
 *     lineFlowAutoAnalysis / lineFlowEvaluator 拷贝到消费侧做对齐），需注入真实 getIotData。
 *
 * 对外暴露与旧 parser 一致的接口：prepareLineFlow / lineIdInfo / getLineFlowModes /
 * analyzeOriginalFlowConditions / bindLineEffect / hightLightLines / hasNoneWorkCondition，
 * 供上层 index.vue 及 buildChartContext 使用。
 */

import { computed, onBeforeUnmount, ref } from 'vue';
import lineFlowAutoAnalysis from './lineFlowAutoAnalysis';
import { evaluateLineFlow } from './lineFlowEvaluator';
import {
    DEFAULT_MODE,
    OPERATING_CONDITION_ATTRIBUTES_SCOPE,
    infoCodeOfConditionObject,
    DEFAULT_LINE_TYPES_IN_PAIRS,
    DEFAULT_GRAPH_CODE_FOR_PUMPS,
    DEFAULT_PUMP_CLASS_CODES
} from './lineFlowShared';

export default (props, params) => {
    const {
        chart,
        idMapInfoCodes,
        useFlowAnimation,
        openingThreshold,
        lineTypesInPairs = DEFAULT_LINE_TYPES_IN_PAIRS,
        graphCodeForPumps = DEFAULT_GRAPH_CODE_FOR_PUMPS,
        pumpClassCodes = DEFAULT_PUMP_CLASS_CODES,
        getIotData
    } = params || {};

    const lineIdInfo = ref({});
    let analysisSession = null;

    /**
     * 求值器上下文：按“当前工况 mode”纯参数化构建（不跨调用共享隐式模式）。
     * isAnyDependenceLineFlowing：依赖线中的任一条在当前同一 mode 下可流动即可；
     * visited 防环：依赖关系异常成环时按“不可依赖”终止，避免无限递归。
     */
    const makeEvalContext = mode => {
        const visited = new Set();
        const ctx = {
            getIotData,
            getObjById: id => analysisSession?.idMapObj?.[id],
            getLineObjById: id => analysisSession?.lineIdInfo?.[id],
            openingThreshold,
            isAnyDependenceLineFlowing: lineIds => {
                return (lineIds || []).some(lineId => {
                    if (visited.has(lineId)) return false;
                    visited.add(lineId);
                    const lineInfo = lineIdInfo.value[lineId];
                    if (!lineInfo) return false;
                    return evaluateLineFlow(lineInfo, mode, ctx).needFlow;
                });
            }
        };
        return ctx;
    };

    const prepareLineFlow = chartData => {
        if (!useFlowAnimation?.value || !chartData) return;
        try {
            analysisSession = lineFlowAutoAnalysis(chartData, {
                lineTypesInPairs,
                graphCodeForPumps,
                pumpClassCodes,
                openingThreshold
            });
            analysisSession.analyzeBuild();
            lineIdInfo.value = analysisSession.lineIdInfo;
            // 调试提示：每条线各工况的自动条件见 lineIdInfo[*].flowRulesByMode，此处仅提示构建完成
            console.log(
                '[useLineFlow_PipelineFlow][DEBUG] prepareLineFlow done, lines:',
                Object.keys(lineIdInfo.value).length
            );
            // 收集需要订阅的信息点（由上层 idMapInfoCodes 记录）
            if (idMapInfoCodes?.value) {
                collectSubscribedInfoCodes(lineIdInfo.value);
            }
        } catch (e) {
            console.error('[useLineFlow_PipelineFlow] prepareLineFlow error', e);
        }
    };

    // 遍历静态 lineInfo 的 flowRulesByMode，把需要读 IOT 的 deviceId + infoCode 登记到
    // idMapInfoCodes（供上层订阅）。deviceId 的 IOT 码由设备对象 classCode/objType 决定。
    const collectSubscribedInfoCodes = lineInfoMap => {
        Object.values(lineInfoMap || {}).forEach(lineInfo => {
            const pushInfo = (id, infoCode) => {
                if (!id) return;
                if (!idMapInfoCodes.value[id]) idMapInfoCodes.value[id] = {};
                idMapInfoCodes.value[id][infoCode] = true;
            };
            const resolvedIds = new Set();
            // 从统一条件模型取全部 deviceIds，据此订阅对应信息点
            Object.values(lineInfo.flowRulesByMode || {}).forEach(rule => {
                (rule.groups || []).forEach(group => {
                    (group.conditions || []).forEach(condition => {
                        (condition.deviceIds || []).forEach(id => resolvedIds.add(id));
                    });
                });
            });
            resolvedIds.forEach(id => {
                const obj = analysisSession?.idMapObj?.[id];
                if (!obj) return;
                // infoCode 口径与求值器 isDeviceOpened 共用 lineFlowShared.infoCodeOfConditionObject，避免订阅/求值错位
                pushInfo(id, infoCodeOfConditionObject(obj));
            });
        });
    };

    const getLineFlowModes = lineId => {
        const lineInfo = lineIdInfo.value[lineId];
        if (!lineInfo) return [DEFAULT_MODE];
        const modes = Array.from(lineInfo.operatingConditionValues ?? []).filter(Boolean);
        return modes.length ? modes : [DEFAULT_MODE];
    };

    /**
     * 编辑器展示“原自动条件”入口：直接消费统一 ruleGroup（不再穷举）。
     * @returns {{ mode, direction, resolved, reason, groups:[] }}
     */
    const analyzeOriginalFlowConditions = (lineId, mode = DEFAULT_MODE) => {
        const lineInfo = lineIdInfo.value[lineId];
        if (!lineInfo) {
            return { mode, direction: 'F', resolved: false, reason: '未解析到管线', groups: [] };
        }
        const rule = lineInfo.flowRulesByMode?.[mode];
        if (!rule) {
            return { mode, direction: 'F', resolved: false, reason: '未找到对应工况规则', groups: [] };
        }
        if (!Array.isArray(rule.groups) || !rule.groups.length) {
            return {
                mode,
                direction: rule.direction || 'F',
                resolved: false,
                reason: '按当前规则未找到可满足的流动条件',
                groups: []
            };
        }
        // 若存在依赖别的线的组，则无法直接展开为设备条件，标记未解决
        const hasDependence = rule.groups.some(group => group.lineDependenceIds?.length);
        if (hasDependence) {
            return {
                mode,
                direction: rule.direction || 'F',
                resolved: false,
                reason: '依赖其他管道流动，暂不能展开为设备条件',
                groups: []
            };
        }
        const groups = rule.groups.map(group => ({
            direction: group.direction || rule.direction || 'F',
            unconditional: Boolean(group.unconditional),
            conditions: (group.conditions || []).map(condition => ({
                deviceIds: [...(condition.deviceIds || [])],
                activationMode: condition.deviceIds?.length === 1 ? 'ALL_ON' : condition.activationMode
            }))
        }));
        return {
            mode,
            direction: rule.direction || 'F',
            resolved: true,
            reason: '',
            groups
        };
    };

    /**
     * 运行时：对某条线求值（供绑定渲染或外部调用）。
     * 纯参数语义：currentOperatingMode 每次显式传入（null/'' 表示无工况，'1.1'~'1.5' 为具体工况），
     * 不再保留“最近一次模式”的跨调用隐式状态（修复旧实现按调用顺序串味、null 不覆盖旧值的问题）。
     */
    const evaluateLine = (lineId, currentOperatingMode) => {
        const lineInfo = lineIdInfo.value[lineId];
        if (!lineInfo) return { needFlow: false, direction: null, mismatchedCond: false };
        const mode = currentOperatingMode == null ? null : currentOperatingMode;
        return evaluateLineFlow(lineInfo, mode, makeEvalContext(mode));
    };

    const bindLineEffect = () => {
        // 编辑侧通常不需要实时绑定渲染；如需要可在此实现 chart 遍历。
        // 运行监测侧接入时应单独实现（见根应用 useLineFlow')，此处保留空实现以保证接口一致。
    };

    const hightLightLines = targetDataObj => {
        if (!chart?.value) return;
        chart.value.traverseModels(model => {
            if (model?.getModelType() !== 'line') return;
            const lineInfo = lineIdInfo.value[model.getModelData()?.id];
            if (!lineInfo) return;
            const { fromId, toId } = lineInfo;
            let hit = false;
            if (targetDataObj?.id) {
                hit = fromId === targetDataObj.id || toId === targetDataObj.id;
            } else if (targetDataObj?.items) {
                hit = targetDataObj.items.some(obj => obj.id === fromId || obj.id === toId);
            }
            model.setState('hightLight', hit);
        });
    };

    const hasNoneWorkCondition = computed(() => {
        if (useFlowAnimation?.value) {
            const info = getIotData?.(props.curSystemId, 'currentOperatingMode');
            return info && OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(info.dataValue);
        }
        return false;
    });

    onBeforeUnmount(() => {
        analysisSession = null;
    });

    return {
        hasNoneWorkCondition,
        lineIdInfo,
        prepareLineFlow,
        getLineFlowModes,
        analyzeOriginalFlowConditions,
        evaluateLine,
        bindLineEffect,
        hightLightLines,
        getAnalysisSession: () => analysisSession
    };
};

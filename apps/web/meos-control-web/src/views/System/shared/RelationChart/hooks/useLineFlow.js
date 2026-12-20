/**
 * 管线流动 hook（模块化重构版）
 *
 * 用 lineFlowAutoAnalysis + lineFlowEvaluator 替代旧 useLineFlow.js 的 monolithic 逻辑，
 * 保持对外接口不变：{ prepareLineFlow, bindLineEffect, hightLightLines, hasNoneWorkCondition }
 *
 * 变更点：
 * - prepareLineFlow 内部委托给 lineFlowAutoAnalysis.analyzeBuild() 完成静态分析
 * - bindLineEffect 内部用 evaluateLineFlow() 替代旧 isShouldFlow()，不再手写条件求值
 * - IOT 订阅收集从旧的 inline 写 idMapInfoCodes 迁移到 analyzeBuild 返回后的 collectSubscribedInfoCodes
 * - 保留旧代码的 createEffect / watchEffect / chart.traverseModels 框架不变
 */

import useEffectWarp from '@/hooks/useEffectWarp';
import DockSingleton from '@/hooks/responsiveDock';
import lineFlowAutoAnalysis from './lineFlowAutoAnalysis';
import { evaluateLineFlow, FLOW_DIRS_EVALUATOR } from './lineFlowEvaluator';
import { OPERATING_CONDITION_ATTRIBUTES_SCOPE, FLOW_DIRS } from './lineFlowShared';

export default (props, params) => {
    const { chart, idMapInfoCodes, useFlowAnimation, openingThreshold } = params;

    const { createEffect, destoryEffect } = useEffectWarp();
    const { getIotData } = DockSingleton.getInstance();
    const lineIdInfo = ref({});

    let _analysisCtx = null; // analyzeBuild 返回的上下文，bindLineEffect 需要读取

    // ==================== prepareLineFlow ====================

    const prepareLineFlow = chartData => {
        if (!useFlowAnimation.value) {
            return;
        }

        const { lineVos } = chartData;
        if (!lineVos?.length) {
            lineIdInfo.value = {};
            return;
        }

        const ctx = lineFlowAutoAnalysis(chartData, params);

        try {
            const { lineIdInfo: newLineIdInfo } = ctx.analyzeBuild();
            _analysisCtx = ctx;

            // IOT 订阅：沿用旧代码的 inline 写法，把受控设备的 infoCode flag 写入 idMapInfoCodes
            // 与旧代码行为对齐：onOffPassByObjs → switchStatus, regulatingPassByObjs → opening
            // 新版 analyzeBuild 已经在 lineIdMapInfo 中补全了 onOffPassByObjs / regulatingPassByObjs
            // 直接遍历写入订阅标记
            Object.values(newLineIdInfo).forEach(lineInfo => {
                // 通断水阀
                (lineInfo.onOffPassByObjs ?? []).forEach(obj => {
                    if (!idMapInfoCodes.value[obj.id]) {
                        idMapInfoCodes.value[obj.id] = {};
                    }
                    idMapInfoCodes.value[obj.id].switchStatus = true;
                });
                // 调节水阀
                (lineInfo.regulatingPassByObjs ?? []).forEach(obj => {
                    if (!idMapInfoCodes.value[obj.id]) {
                        idMapInfoCodes.value[obj.id] = {};
                    }
                    idMapInfoCodes.value[obj.id].opening = true;
                });
            });

            lineIdInfo.value = newLineIdInfo;
        } catch (e) {
            console.log('e: ', e);
        }
    };

    // ==================== bindLineEffect ====================

    const makeEvalCtx = modeKey => {
        const ctx = {
            getIotData: (objId, infoCode) => {
                // 将 per-object 调用适配为旧的 per-system getIotData
                return getIotData(objId, infoCode);
            },
            getObjById: id => _analysisCtx?.idMapObj?.[id],
            getLineObjById: id => lineIdInfo.value[id],
            openingThreshold,
            isAnyDependenceLineFlowing: lineIds =>
                (lineIds || []).some(lineIdN => {
                    const depLine = lineIdInfo.value[lineIdN];
                    if (!depLine) return false;
                    try {
                        return evaluateLineFlow(depLine, modeKey, ctx)?.needFlow === true;
                    } catch (e) {
                        return false;
                    }
                })
        };
        return ctx;
    };
    const bindLineEffect = () => {
        destoryEffect();
        setTimeout(() => {
            createEffect(() => {
                chart.value.traverseModels(model => {
                    if (model?.getModelType() === 'line') {
                        watchEffect(() => {
                            if (!props.show) {
                                model.setState('flowFoward', false);
                                model.setState('flowBack', false);
                                return;
                            }
                            const info = getIotData(props.curSystemId, 'currentOperatingMode');
                            const lineId = model.getModelData()?.id;
                            const lineInfo = lineIdInfo.value[lineId];

                            if (lineInfo) {
                                model.setState('lowerOrder', false);
                                model.setState('higherOrder', false);
                                const { hasOperatingCondition, defaultDir } = lineInfo;

                                // 用 evaluateLineFlow 替代旧 isShouldFlow
                                const curOperatingCondition = hasOperatingCondition ? info.dataValue : null;
                                const {
                                    needFlow,
                                    direction: evaluatedDirection,
                                    mismatchedCond
                                } = evaluateLineFlow(lineInfo, curOperatingCondition, makeEvalCtx(curOperatingCondition));

                                model.setState('mismatchedCond', mismatchedCond);

                                // 流向以求值结果为准：它已合并“保存的流向覆盖(ORIGINAL)”与
                                // “自定义规则组方向(MANUAL)”。若仍按 conditionMapDir/defaultDir 推导，
                                // 保存的流向会在运行时被静态分析的自动方向盖掉。
                                const curDir = evaluatedDirection || defaultDir;
                                const dirStateName = curDir === FLOW_DIRS.F ? 'flowFoward' : 'flowBack';
                                // evaluateLineFlow(lineInfo, curOperatingCondition, {
                                //     getIotData: (objId, infoCode) => {
                                //         // 将 per-object 调用适配为旧的 per-system getIotData
                                //         return getIotData(objId, infoCode);
                                //     },
                                //     getObjById: id => _analysisCtx?.idMapObj?.[id],
                                //     getLineObjById: id => lineIdInfo.value[id],
                                //     openingThreshold
                                // });

                                const renderOrderState = mismatchedCond ? 'lowerOrder' : needFlow ? 'higherOrder' : '';
                                if (renderOrderState) {
                                    model.setState(renderOrderState, true);
                                }
                                if (needFlow) {
                                    model.setState(dirStateName, true);
                                } else {
                                    model.setState('flowFoward', false);
                                    model.setState('flowBack', false);
                                }
                            }
                        });
                    }
                });
            });
        }, 0);
    };

    // ==================== hightLightLines ====================

    const hightLightLines = targetDataObj => {
        chart.value.traverseModels(model => {
            if (model?.getModelType() === 'line') {
                const lineId = model.getModelData()?.id;
                const lineInfo = lineIdInfo.value[lineId];
                if (lineInfo) {
                    const { fromId, toId } = lineInfo;
                    if (!targetDataObj) {
                        model.setState('hightLight', false);
                    } else if (targetDataObj.id) {
                        model.setState('hightLight', fromId === targetDataObj.id || toId === targetDataObj.id);
                    } else if (targetDataObj.items) {
                        model.setState(
                            'hightLight',
                            targetDataObj.items.some(obj => obj.id === fromId || obj.id === toId)
                        );
                    }
                }
            }
        });
    };

    // ==================== hasNoneWorkCondition ====================

    const hasNoneWorkCondition = computed(() => {
        if (useFlowAnimation.value) {
            const info = getIotData(props.curSystemId, 'currentOperatingMode');
            return info && OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(info.dataValue);
        }
        return false;
    });

    onBeforeUnmount(() => {
        destoryEffect();
    });

    return {
        hasNoneWorkCondition,
        prepareLineFlow,
        bindLineEffect,
        hightLightLines
    };
};

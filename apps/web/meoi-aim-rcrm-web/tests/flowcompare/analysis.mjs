/**
 * 管道流动 —— 统一静态分析模块
 *
 * 以根应用 src/views/System/shared/RelationChart/hooks/useLineFlow.js 为基础迁移，
 * 最终产出一套不依赖任何 IOT 实时值的“统一条件模型 ruleGroup”，编辑侧与消费侧共用。
 *
 * 设计约定（方案 A）：
 * - 本模块一次性完成全部静态分析，完全不读 IOT。
 * - 输出按“线 × 工况(mode)”的 ruleGroup：
 *     groups: [{ direction, unconditional, conditions: [{ deviceIds, activationMode: 'ALL_ON'|'ANY_ON' }] }]
 * - 组之间 OR、组内条件 AND；direction 为该工况对应流向。
 * - 消费侧运行时仅负责“根据 deviceId 的 classCode 选 infoCode 读 IOT 值”对 ruleGroup 求值（见 lineFlowEvaluator.js）。
 */

// 领域常量/口径收敛到 ./lineFlowShared（.js 与 tests/flowcompare 对拍副本保持同步，勿在本文件重复定义）
import {
    DEFAULT_MODE,
    FLOW_DIRS,
    ON_OFF_VLAUE_CLASSCODE,
    OPERATING_CONDITION_ATTRIBUTES_SCOPE,
    REGULATING_VLAUE_CLASSCODE
} from './lineFlowShared.mjs';

// 水泵类,可根据入参覆盖
let WATER_PUMP_CLASSCODES = ['ACCCOP', 'ACCCCP', 'ACCCGP', 'ACGEFP', 'ACCGP', 'ACCPC', 'ACOPC'];

const ALLOW_REL_CODES = ['Supply', 'Return', 'Condensate', 'Eq2Sp', 'Glycol'];
// 分水器
const WATER_DIVIDER_CLASSCODE = 'ACGEDB';
// 集水器
const WATER_COLLECTOR_CLASSCODE = 'ACGECL';

// 市政热力接驳点
const CITY_HEAT_CONP_CODE = 'WSGEMH';
// 市政接驳点
const CITY_CONP_CODE = 'WSGECN';
// 蒸汽采暖凝结水管
const STEAM_HEATING_CONDENSATE_PIPE = 'CHPPCD';

// 换热器
const HEAT_EXCHANGER_CODE = 'ACGEHE';
// 空调控制分区
const AC_ZONE_CODE = 'ACZone';

// 情况9的3种类型
const S9_TYPE = {
    CITY_HEAT_2_VALUE: 1,
    VALUE_2_HEAT_EXCHANGER: 2,
    HEAT_EXCHANGER_2_STEAM_HEATING_PIPE: 3
};
// 堵头class codes ;蒸汽采暖凝结水管 采暖水供水管 采暖水回水管
const PLUG_CLASSCODES = ['CHPPCD', 'ACPPHS', 'ACPPHR'];

// 是堵头
const isPlug = clasCode => {
    return PLUG_CLASSCODES.includes(clasCode);
};
// 一端是堵头，另一端是换热器
const isPlugAndHeatExchanger = (objA, objB) => {
    if (!objA || !objB) {
        return false;
    }
    return (
        (isPlug(objA.classCode) && objB.classCode === HEAT_EXCHANGER_CODE) ||
        (isPlug(objB.classCode) && objA.classCode === HEAT_EXCHANGER_CODE)
    );
};
// 是有效的边类型
const inValidRelCodes = relCode => {
    return ALLOW_REL_CODES.includes(relCode);
};
// 是阀门
const isVlaue = classCode => classCode === ON_OFF_VLAUE_CLASSCODE || classCode === REGULATING_VLAUE_CLASSCODE;

// 是市政热力接驳点/市政接驳点--换热器的管线
const isCityHeatLineShipe = (objA, objB) => {
    const codes = new Set([objA.classCode, objB.classCode]);
    return (
        codes.size === 2 &&
        [...codes].some(classCode => isLikeCityConpPoint(classCode)) &&
        (codes.has(HEAT_EXCHANGER_CODE) || codes.has(AC_ZONE_CODE))
    );
};

// 是采暖水关系、蒸汽采暖管网
const isLikeHeatWaterLoop = graphCode => {
    return graphCode === 'HeatWaterLoop' || graphCode === 'SteamHeatingPipes';
};

// 是市政热力接驳点、市政接驳点 || classCode === STEAM_HEATING_CONDENSATE_PIPE
const isLikeCityConpPoint = classCode => classCode === CITY_HEAT_CONP_CODE || classCode === CITY_CONP_CODE;

const isDivider = obj => obj?.classCode === WATER_DIVIDER_CLASSCODE;
const isCollector = obj => obj?.classCode === WATER_COLLECTOR_CLASSCODE;

// 分水器或集水器
const isDividerOrCollector = obj => isDivider(obj) || isCollector(obj);

// 是水泵类型
const isWaterPump = obj => {
    return obj?.classCode && WATER_PUMP_CLASSCODES.includes(obj.classCode);
};

//情况9: 市政接驳点/市政热力接驳点-水阀,水阀-换热器,换热器-蒸汽采暖凝结水管
const getSituation9Type = (objA, objB) => {
    if (!objA || !objB) {
        return { type: 0 };
    }
    let type = 0,
        onOffPassByObj = null,
        regulatingPassByObj = null,
        vlaue = null;

    const isCityHeat2Value =
        (isLikeCityConpPoint(objA.classCode) && isVlaue(objB.classCode)) ||
        (isLikeCityConpPoint(objB.classCode) && isVlaue(objA.classCode));
    const isValue2HeatExchanger =
        (isVlaue(objA.classCode) && HEAT_EXCHANGER_CODE === objB.classCode) ||
        (isVlaue(objB.classCode) && HEAT_EXCHANGER_CODE === objA.classCode);

    vlaue = isVlaue(objA.classCode) ? objA : isVlaue(objB.classCode) ? objB : null;
    if (vlaue) {
        if (vlaue.classCode === ON_OFF_VLAUE_CLASSCODE) {
            onOffPassByObj = vlaue;
        } else {
            regulatingPassByObj = vlaue;
        }
    }
    const classCodeSet = new Set([objA.classCode, objB.classCode]);
    const isHeatExchanger2SteamHeatingPipes =
        classCodeSet.has(HEAT_EXCHANGER_CODE) && classCodeSet.has(STEAM_HEATING_CONDENSATE_PIPE);
    if (isCityHeat2Value) {
        type = S9_TYPE.CITY_HEAT_2_VALUE;
    } else if (isValue2HeatExchanger) {
        type = S9_TYPE.VALUE_2_HEAT_EXCHANGER;
    } else if (isHeatExchanger2SteamHeatingPipes) {
        type = S9_TYPE.HEAT_EXCHANGER_2_STEAM_HEATING_PIPE;
    }
    return { type, onOffPassByObj, regulatingPassByObj };
};
// 获取空调控制分区到集水器
const getACZone2WaterCollector = (objA, objB) => {
    if (objA?.classCode && objB?.classCode) {
        const classCodeSet = new Set();
        classCodeSet.add(objA.classCode);
        classCodeSet.add(objB.classCode);
        if (classCodeSet.has(WATER_COLLECTOR_CLASSCODE) && classCodeSet.has(AC_ZONE_CODE)) {
            const dir = objA.classCode === WATER_COLLECTOR_CLASSCODE ? FLOW_DIRS.T : FLOW_DIRS.F;
            return { isSure: true, dir };
        }
    }
    return { isSure: false };
};

// A 与 B 连接的
const isA2B = (aId, bId, orginLines) => {
    return orginLines?.some(l => {
        const { dataObject } = l;
        if (dataObject) {
            const { objFrom, objTo } = dataObject;
            return (aId === objFrom && bId === objTo) || (bId === objFrom && aId === objTo);
        }
        return false;
    });
};
// 找公共泵组设备
const findSharedPumps = (relAObjs, relBObjs, idMapObj, orginLines) => {
    const idRecord = {};
    const arr = [];
    relAObjs.forEach(idA => {
        const objA = idMapObj[idA];
        relBObjs.forEach(idB => {
            const objB = idMapObj[idB];
            if (idA === idB) {
                if (objB && !idRecord[objB.id] && isWaterPump(objB)) {
                    arr.push(objB);
                    idRecord[objB.id] = true;
                }
            } else {
                // 用 [idA,idB] / [idB,idA] 两个显式 key 登记双向去重，避免依赖 `Array.prototype.reverse` 的
                // 原地副作用去凑第二把行的 key(顺序耦合易被 future 重构误伤)。语义与旧实现完全一致：
                // 只要双向中任一把出现过就视为已登记,不再重复 push 同一条[A,B]/[B,A]边。
                const keyAB = `${idA}-${idB}`;
                const keyBA = `${idB}-${idA}`;
                if (objA && objB && !idRecord[keyAB] && !idRecord[keyBA]) {
                    if (isWaterPump(objA) && isWaterPump(objB) && isA2B(idA, idB, orginLines)) {
                        arr.push([objA, objB]);
                        idRecord[keyAB] = true;
                        idRecord[keyBA] = true;
                    }
                }
            }
        });
    });
    return arr;
};

const initIdMapArray = (idMap, id) => {
    if (!idMap[id]) {
        idMap[id] = [];
    }
};
const lineContainPassBy = (lineInfo, passByObj) => {
    const valveObjs = lineInfo.publicValveObjs ?? [
        ...(lineInfo.onOffPassByObjs ?? []),
        ...(lineInfo.regulatingPassByObjs ?? [])
    ];
    return valveObjs.some(obj => obj.id === passByObj.id);
};

export default (chartData, params) => {
    const { lineTypesInPairs, graphCodeForPumps, pumpClassCodes } = params || {};
    WATER_PUMP_CLASSCODES = pumpClassCodes?.length ? [...pumpClassCodes] : [...WATER_PUMP_CLASSCODES];

    const { lineVos, passByVos, groupVos, equipmentNodeVos } = chartData || {};
    const idMapObj = {};
    const packNodeIdMap = {};
    const standaloneEquipmentNodeIds = new Set();
    const anchorObjIdMap = {};

    // 是相对线类型：如冷冻水/冷却水 关系，采暖水/地源热泵地源水，蒸汽采暖供汽
    const isPairedLine = code => {
        return lineTypesInPairs?.some(obj => obj.graphCode === code);
    };

    // 本期仅支持作为独立 equipmentNode 的二通节点阀
    const isStandaloneNodeValve = obj => {
        return !!obj?.id && standaloneEquipmentNodeIds.has(obj.id) && isVlaue(obj.classCode);
    };

    // ---- 建图 ----
    passByVos?.forEach(item => {
        const { dataObject } = item;
        if (dataObject) idMapObj[dataObject.id] = dataObject;
    });
    groupVos?.forEach(item => {
        const { dataObject, anchor2EquipmentNodeList } = item;
        if (dataObject) {
            idMapObj[dataObject.id] = dataObject;
            if (anchor2EquipmentNodeList) {
                Object.values(anchor2EquipmentNodeList)?.forEach(anchor => {
                    if (anchor) {
                        Object.values(anchor)?.forEach(nodeArr => {
                            nodeArr?.forEach(obj => {
                                if (dataObject.id) anchorObjIdMap[obj.dataObject?.id] = dataObject.id;
                            });
                        });
                    }
                });
            }
        }
    });
    equipmentNodeVos?.forEach(item => {
        const { dataObject, compType, anchor2EquipmentNodeList } = item;
        if (dataObject) {
            if (compType === 'packNode' && dataObject.items?.length > 0) {
                dataObject.items.forEach(obj => {
                    idMapObj[obj.id] = { ...obj, nodeId: item.id };
                });
                packNodeIdMap[item.id] = item;
            } else if (dataObject.id) {
                idMapObj[dataObject.id] = dataObject;
                standaloneEquipmentNodeIds.add(dataObject.id);
            }
            if (anchor2EquipmentNodeList) {
                Object.values(anchor2EquipmentNodeList)?.forEach(anchor => {
                    if (anchor) {
                        Object.values(anchor)?.forEach(nodeArr => {
                            nodeArr?.forEach(obj => {
                                if (dataObject.id) anchorObjIdMap[obj.dataObject?.id] = dataObject.id;
                            });
                        });
                    }
                });
            }
        }
    });

    // ---- 线邻接与 lineInfo ----
    // 原始线级邻接 objRelLinesMap：仅用于“节点阀链路识别(prepareNodeValveContexts)”与“情况9依赖线”。
    // 原始对象级邻接 objRelObjsMap：保留对外暴露；内部找泵已统一改用虚拟邻接（见 prepareVirtualTopology）。
    const objRelObjsMap = {};
    const objRelLinesMap = {};
    const lineIdMapInfo = {};

    // ---- 虚拟拓扑（节点阀链路折叠为“逻辑线”）----
    // 链路折叠后，找泵(规则1—5)与公共阀查找统一走虚拟邻接，使
    // “节点阀建模”与“内联阀建模”的判定结果一致。原始邻接不受影响(仍供链路识别/情况9使用)。
    const nodeValveVirtualLines = [];
    const virtualLineByLineId = {};
    const virtualLineById = {};
    const vObjRelLinesMap = {};
    const vObjRelObjsMap = {};
    let virtualLinesForAdjacency = [];

    // 邻接访问（规则1—5、公共阀）：统一走虚拟拓扑。
    // 注：prepareNodeValveContexts / 情况9依赖线不使用本函数，它们直接用原始 objRelLinesMap。
    const getLinesByLinkObj = p => {
        let arr = [];
        const obj = typeof p === 'string' ? idMapObj[p] : p;
        if (obj) {
            if (obj.nodeId && packNodeIdMap[obj.nodeId] && obj.classCode === AC_ZONE_CODE) {
                packNodeIdMap[obj.nodeId]?.dataObject?.items?.forEach(item => {
                    if (vObjRelLinesMap[item.id]) arr = arr.concat(vObjRelLinesMap[item.id]);
                });
            } else {
                arr = vObjRelLinesMap[obj.id] ?? [];
            }
        }
        return arr;
    };

    // 按 id 取线信息：绘图线取 lineIdMapInfo；链路折叠出的逻辑线取 virtualLineById。
    const getLineInfoById = id => lineIdMapInfo[id] ?? virtualLineById[id];

    /**
     * 判定两个对象 id 是否指向同一个“端点”。
     * 打包节点（compType === 'packNode'）在数据里是多个 ACZone 空间对象，但图上是一个节点：
     * 邻线收集（getLinesByLinkObj）早已按打包节点整体展开，端点校验必须同口径，否则同节点内
     * 兄弟空间支线上的水阀 / 水泵会被误过滤（例如「大商业」与「影院」同属一个打包节点）。
     * 说明：锚点（anchorCode）仍按真实对象取，故 getAnchorCodeByObjId 不做此放宽。
     */
    const isSameEndpoint = (idA, idB) => {
        if (!idA || !idB) return false;
        if (idA === idB) return true;
        const a = idMapObj[idA];
        const b = idMapObj[idB];
        return Boolean(
            a &&
                b &&
                a.nodeId &&
                b.nodeId &&
                a.nodeId === b.nodeId &&
                a.classCode === AC_ZONE_CODE &&
                b.classCode === AC_ZONE_CODE
        );
    };

    /**
     * 按身份取“邻接对象”集合（供规则1 使用）。
     * vObjRelObjsMap 是按具体对象 id 建立的索引、未做打包展开，直接取会漏掉兄弟空间支线上的设备，
     * 因此统一经 getLinesByLinkObj 派生，保证与邻线收集同口径。
     */
    const getLinkObjIdsByIdentity = p => {
        const selfId = typeof p === 'string' ? p : p?.id;
        const out = new Set();
        (getLinesByLinkObj(p) ?? []).forEach(line => {
            [line.fromId, line.toId].forEach(id => {
                if (id && !isSameEndpoint(id, selfId)) out.add(id);
            });
        });
        return [...out];
    };

    /**
     * 与 getOtherLineObjId 同义，但按端点身份匹配。
     * 仅用于找泵规则4；节点阀链路识别仍使用严格匹配的 getOtherLineObjId，
     * 避免放宽端点匹配后改变链路识别结果。
     */
    const getOtherLineObjIdByIdentity = (lineInfo, objId) => {
        if (isSameEndpoint(lineInfo?.fromId, objId)) return lineInfo.toId;
        if (isSameEndpoint(lineInfo?.toId, objId)) return lineInfo.fromId;
        return null;
    };

    const getOtherLineObjId = (lineInfo, objId) => {
        if (lineInfo?.fromId === objId) return lineInfo.toId;
        if (lineInfo?.toId === objId) return lineInfo.fromId;
        return null;
    };

    const getAnchorCodeByObjId = (lineInfo, objId) => {
        if (lineInfo?.fromId === objId) return lineInfo.fromAnchorCode;
        if (lineInfo?.toId === objId) return lineInfo.toAnchorCode;
        return null;
    };

    const getLineDirByCondition = (lineInfo, operatingCondition) => {
        if (OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(operatingCondition)) {
            if (lineInfo.hasOperatingCondition) {
                return lineInfo.conditionMapDir?.[operatingCondition] ?? null;
            }
            return lineInfo.defaultDir;
        }
        return lineInfo.defaultDir;
    };

    const isLineFlowIntoObj = (lineInfo, objId, dir) => {
        if (dir === FLOW_DIRS.F) return lineInfo.toId === objId;
        if (dir === FLOW_DIRS.T) return lineInfo.fromId === objId;
        return null;
    };

    const isSameSideLine = (srcObjId, srcLineInfo, targetLineInfo) => {
        const { fromId, toId, fromAnchorCode, toAnchorCode } = targetLineInfo;
        const srcAnchorCode =
            srcObjId === srcLineInfo.fromId
                ? srcLineInfo.fromAnchorCode
                : srcObjId === srcLineInfo.toId
                ? srcLineInfo.toAnchorCode
                : null;
        const theLineAnchorCode = srcObjId === fromId ? fromAnchorCode : srcObjId === toId ? toAnchorCode : null;
        if (srcAnchorCode && theLineAnchorCode) {
            const srcSide = srcAnchorCode.charAt(0);
            const theSide = theLineAnchorCode.charAt(0);
            if (srcSide && theSide && theSide !== srcSide) return false;
        }
        return true;
    };

    // 第一遍：线基础信息 + 邻接
    lineVos?.forEach(line => {
        const { dataObject, passBys, id, dataObjectAll, from, to } = line;
        try {
            if (dataObject) {
                if (!idMapObj[dataObject.objFrom] && anchorObjIdMap[dataObject.objFrom]) {
                    dataObject.objFrom = anchorObjIdMap[dataObject.objFrom];
                }
                if (!idMapObj[dataObject.objTo] && anchorObjIdMap[dataObject.objTo]) {
                    dataObject.objTo = anchorObjIdMap[dataObject.objTo];
                }
                const { objFrom, objTo, graphCode, relCode } = dataObject;
                initIdMapArray(objRelObjsMap, objFrom);
                initIdMapArray(objRelObjsMap, objTo);
                initIdMapArray(objRelLinesMap, objFrom);
                initIdMapArray(objRelLinesMap, objTo);
                objRelObjsMap[objFrom].push(objTo);
                objRelObjsMap[objTo].push(objFrom);
                objRelLinesMap[objFrom].push(line);
                objRelLinesMap[objTo].push(line);

                const cityHeatInfo = getSituation9Type(idMapObj[dataObject.objFrom], idMapObj[dataObject.objTo]);
                const passByObjs = passBys?.map(passById => idMapObj[passById])?.filter(Boolean);
                // 以原始 from/to 端点判定“市政热/接驳点-换热器”段免判泵（同老 useLineFlow step，先于找泵确立语义开关）
                const rawFrom = idMapObj[dataObject.objFrom];
                const rawTo = idMapObj[dataObject.objTo];
                let needJuddgePumpOpen = cityHeatInfo.type === 0;
                if (
                    needJuddgePumpOpen &&
                    rawFrom &&
                    rawTo &&
                    !isWaterPump(rawFrom) &&
                    !isWaterPump(rawTo) &&
                    isCityHeatLineShipe(rawFrom, rawTo)
                ) {
                    needJuddgePumpOpen = false; // 板换-市政段无需判断水泵开启状态
                }

                const lineInfo = {
                    id,
                    fromId: objFrom,
                    toId: objTo,
                    fromAnchorCode: from?.anchorCode,
                    toAnchorCode: to?.anchorCode,
                    graphCode,
                    relCode,
                    needJuddgePumpOpen,
                    simulation9Type: cityHeatInfo.type
                };
                lineInfo.onOffPassByObjs = passByObjs?.filter(obj => obj.classCode === ON_OFF_VLAUE_CLASSCODE) ?? [];
                if (cityHeatInfo.type > 0 && cityHeatInfo.onOffPassByObj) {
                    lineInfo.onOffPassByObjs.push(cityHeatInfo.onOffPassByObj);
                }
                lineInfo.regulatingPassByObjs =
                    passByObjs?.filter(obj => obj.classCode === REGULATING_VLAUE_CLASSCODE) ?? [];
                if (cityHeatInfo.type > 0 && cityHeatInfo.regulatingPassByObj) {
                    lineInfo.regulatingPassByObjs.push(cityHeatInfo.regulatingPassByObj);
                }

                let hasOperatingCondition = false;
                const conditionMapDir = {};
                const operatingConditionValues = new Set();
                const allRelationObjects = dataObjectAll?.length ? dataObjectAll : [dataObject];
                allRelationObjects.forEach(obj => {
                    let conditions = obj?.infos?.coldStorageCondition;
                    conditions = conditions && Array.isArray(conditions) ? conditions : conditions ? [conditions] : [];
                    conditions.forEach(condition => {
                        if (condition !== null && condition !== undefined && condition !== '') {
                            operatingConditionValues.add(String(condition));
                        }
                    });
                });

                const allDirs = new Set();
                dataObjectAll?.forEach(obj => {
                    if (obj.reverse) allDirs.add(obj.reverse);
                    let coldStorageCondition = obj.infos?.coldStorageCondition;
                    coldStorageCondition =
                        coldStorageCondition && Array.isArray(coldStorageCondition)
                            ? coldStorageCondition
                            : coldStorageCondition
                            ? [coldStorageCondition]
                            : null;
                    if (!coldStorageCondition?.some(cond => OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(cond))) {
                        lineInfo.defaultDir = obj.reverse;
                    }
                    coldStorageCondition?.forEach(cond => {
                        if (OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(cond)) {
                            if (!hasOperatingCondition) hasOperatingCondition = true;
                            conditionMapDir[cond] = obj.reverse;
                        }
                    });
                });
                const acZone2WaterCollector = getACZone2WaterCollector(
                    idMapObj[dataObject.objFrom],
                    idMapObj[dataObject.objTo]
                );
                if (acZone2WaterCollector.isSure) {
                    lineInfo.defaultDir = acZone2WaterCollector.dir;
                    allDirs.clear();
                    allDirs.add(lineInfo.defaultDir);
                }
                if (!lineInfo.defaultDir) lineInfo.defaultDir = FLOW_DIRS.F;
                if (allDirs.size > 0) {
                    lineInfo.enableDir = allDirs.size > 1 ? FLOW_DIRS.BOTH : Array.from(allDirs)[0];
                }
                lineInfo.hasOperatingCondition = hasOperatingCondition;
                lineInfo.conditionMapDir = conditionMapDir;
                lineInfo.operatingConditionValues = operatingConditionValues;
                lineIdMapInfo[id] = lineInfo;
            }
        } catch (e) {
            console.log('e: ', e);
        }
    });

    // ---- 节点型水阀局部链路 ----
    const prepareNodeValveContexts = () => {
        const walkToEffectiveEndpoint = ({
            startObjId,
            incomingLineId,
            graphCode,
            relCode,
            visitedValveIds,
            lineIds,
            nodeValves
        }) => {
            let currentObjId = startObjId;
            let currentLineId = incomingLineId;

            while (isStandaloneNodeValve(idMapObj[currentObjId])) {
                if (visitedValveIds.has(currentObjId)) {
                    return { valid: false, reason: '节点阀链路存在环路' };
                }
                visitedValveIds.add(currentObjId);
                nodeValves.set(currentObjId, idMapObj[currentObjId]);

                const relLineInfos = (objRelLinesMap[currentObjId] ?? []).map(l => lineIdMapInfo[l.id]).filter(Boolean);
                if (relLineInfos.some(li => li.simulation9Type > 0)) {
                    return { valid: false, protectedBySituation9: true, reason: '节点阀关联情况9线段' };
                }
                if (relLineInfos.length !== 2) {
                    return { valid: false, reason: '二通节点阀的直连线数不等于2' };
                }
                if (relLineInfos.some(li => li.graphCode !== graphCode || li.relCode !== relCode)) {
                    return { valid: false, reason: '节点阀两侧graphCode或relCode不一致' };
                }
                const nextLineInfo = relLineInfos.find(li => li.id !== currentLineId);
                if (!nextLineInfo) {
                    return { valid: false, reason: '节点阀无法唯一确定另一侧线段' };
                }
                const nextObjId = getOtherLineObjId(nextLineInfo, currentObjId);
                if (!nextObjId || !idMapObj[nextObjId]) {
                    return { valid: false, reason: '节点阀链路的对侧设备不存在' };
                }
                lineIds.add(nextLineInfo.id);
                currentLineId = nextLineInfo.id;
                currentObjId = nextObjId;
            }

            if (!idMapObj[currentObjId]) {
                return { valid: false, reason: '节点阀链路未找到有效端点' };
            }
            return {
                valid: true,
                endpointId: currentObjId,
                anchorCode: getAnchorCodeByObjId(lineIdMapInfo[currentLineId], currentObjId)
            };
        };

        const isDirectionContinuous = (context, operatingCondition) => {
            if (!context.topologyValid) return false;
            return context.nodeValveObjs.every(valve => {
                const valveLineInfos = context.lineIds
                    .map(lineId => lineIdMapInfo[lineId])
                    .filter(li => li && (li.fromId === valve.id || li.toId === valve.id));
                if (valveLineInfos.length !== 2) return false;
                const flowIntoValveStates = valveLineInfos.map(li => {
                    const dir = getLineDirByCondition(li, operatingCondition);
                    return isLineFlowIntoObj(li, valve.id, dir);
                });
                return flowIntoValveStates.includes(true) && flowIntoValveStates.includes(false);
            });
        };

        Object.values(lineIdMapInfo).forEach(srcLineInfo => {
            if (srcLineInfo.simulation9Type > 0) return;
            const fromObj = idMapObj[srcLineInfo.fromId];
            const toObj = idMapObj[srcLineInfo.toId];
            if (!isStandaloneNodeValve(fromObj) && !isStandaloneNodeValve(toObj)) return;

            const lineIds = new Set([srcLineInfo.id]);
            const nodeValves = new Map();
            const visitedValveIds = new Set();
            const commonParams = {
                incomingLineId: srcLineInfo.id,
                graphCode: srcLineInfo.graphCode,
                relCode: srcLineInfo.relCode,
                visitedValveIds,
                lineIds,
                nodeValves
            };
            const fromResult = walkToEffectiveEndpoint({ ...commonParams, startObjId: srcLineInfo.fromId });
            const toResult = fromResult.protectedBySituation9
                ? fromResult
                : walkToEffectiveEndpoint({ ...commonParams, startObjId: srcLineInfo.toId });

            if (fromResult.protectedBySituation9 || toResult.protectedBySituation9) return;

            const context = {
                topologyValid: fromResult.valid && toResult.valid,
                invalidReason: fromResult.valid ? toResult.reason : fromResult.reason,
                effectiveFromId: fromResult.endpointId,
                effectiveToId: toResult.endpointId,
                effectiveFromAnchorCode: fromResult.anchorCode,
                effectiveToAnchorCode: toResult.anchorCode,
                lineIds: Array.from(lineIds),
                nodeValveObjs: Array.from(nodeValves.values()),
                directionValidMap: {}
            };
            context.directionValidMap.DEFAULT = isDirectionContinuous(context);
            OPERATING_CONDITION_ATTRIBUTES_SCOPE.forEach(oc => {
                context.directionValidMap[oc] = isDirectionContinuous(context, oc);
            });
            srcLineInfo.nodeValveContext = context;
        });
    };

    // ---- 折叠节点阀链路为“逻辑线”，并据此建虚拟邻接 ----
    // 逻辑线 = 用“有效端点”替换链路两端、把链路阀门当作该边“途经阀”的一条线，
    // 于是后续找泵规则1—5 与公共阀查找无需再对节点阀做特判：链路在拓扑上等价于“内联阀”。
    // 输出仍按绘图线维度(flowRulesByMode 挂在绘图线 lineInfo 上)，逻辑线只参与拓扑计算。
    const prepareVirtualTopology = () => {
        nodeValveVirtualLines.length = 0;
        [virtualLineByLineId, virtualLineById, vObjRelLinesMap, vObjRelObjsMap].forEach(map =>
            Object.keys(map).forEach(k => delete map[k])
        );
        virtualLinesForAdjacency = [];

        // 1) 每条合规链路折叠为一条逻辑线（按 有效端点|阀门|链路线段 去重）
        const pathKeys = new Set();
        Object.values(lineIdMapInfo).forEach(lineInfo => {
            const context = lineInfo.nodeValveContext;
            if (!context?.topologyValid || !context.nodeValveObjs?.length) return;
            const { effectiveFromId, effectiveToId } = context;
            if (!effectiveFromId || !effectiveToId || isSameEndpoint(effectiveFromId, effectiveToId)) return;

            const pathKey = [
                [effectiveFromId, effectiveToId].sort().join('-'),
                context.nodeValveObjs
                    .map(obj => obj.id)
                    .sort()
                    .join('-'),
                [...context.lineIds].sort().join('-')
            ].join('|');
            if (pathKeys.has(pathKey)) return;
            pathKeys.add(pathKey);

            const chainLineInfos = context.lineIds.map(id => lineIdMapInfo[id]).filter(Boolean);
            // 途经阀 = 链路全部节点阀 + 链路各绘图线自身的途经阀（按 id 去重）
            const valveMap = new Map(context.nodeValveObjs.map(obj => [obj.id, obj]));
            chainLineInfos.forEach(li => {
                [...(li.onOffPassByObjs ?? []), ...(li.regulatingPassByObjs ?? [])].forEach(obj =>
                    valveMap.set(obj.id, obj)
                );
            });
            const chainValves = Array.from(valveMap.values());

            // 方向口径：链路上各绘图线描述同一条逻辑边、正常应一致；
            // 不一致时按“安全优先”退化为 BOTH（BOTH 在规则2/公共阀里视为放行，与旧语义一致）。
            const enableDirs = new Set(chainLineInfos.map(li => li.enableDir).filter(Boolean));
            const firstWithDefaultDir = chainLineInfos.find(li => li.defaultDir);
            const conditionMapDir = {};
            chainLineInfos.forEach(li => {
                Object.entries(li.conditionMapDir ?? {}).forEach(([mode, dir]) => {
                    if (!(mode in conditionMapDir)) conditionMapDir[mode] = dir;
                });
            });
            const operatingConditionValues = new Set();
            chainLineInfos.forEach(li => {
                (li.operatingConditionValues ?? []).forEach(v => operatingConditionValues.add(v));
            });

            const virtualLine = {
                id: `nvline:${[...context.lineIds].sort().join('+')}`,
                isNodeValveVirtualLine: true,
                fromId: effectiveFromId,
                toId: effectiveToId,
                fromAnchorCode: context.effectiveFromAnchorCode,
                toAnchorCode: context.effectiveToAnchorCode,
                // 供 isA2B 等按 dataObject 口径判断“两对象是否相邻”
                dataObject: { objFrom: effectiveFromId, objTo: effectiveToId },
                graphCode: lineInfo.graphCode,
                relCode: lineInfo.relCode,
                needJuddgePumpOpen: chainLineInfos.some(li => li.needJuddgePumpOpen === true),
                simulation9Type: 0,
                onOffPassByObjs: chainValves.filter(obj => obj.classCode === ON_OFF_VLAUE_CLASSCODE),
                regulatingPassByObjs: chainValves.filter(obj => obj.classCode === REGULATING_VLAUE_CLASSCODE),
                // 与 preparePublicValveSearchContexts 对链路线的口径一致：链路全部阀门
                publicValveObjs: chainValves,
                enableDir:
                    enableDirs.size === 1
                        ? Array.from(enableDirs)[0]
                        : enableDirs.size > 1
                        ? FLOW_DIRS.BOTH
                        : undefined,
                defaultDir: firstWithDefaultDir?.defaultDir,
                hasOperatingCondition: chainLineInfos.some(li => li.hasOperatingCondition),
                conditionMapDir,
                operatingConditionValues,
                nodeValveContext: context,
                chainLineIds: [...context.lineIds]
            };
            nodeValveVirtualLines.push(virtualLine);
            virtualLineById[virtualLine.id] = virtualLine;
            context.lineIds.forEach(lineId => {
                virtualLineByLineId[lineId] = virtualLine;
            });
        });

        // 2) 虚拟线集合：未被链路折叠的绘图线 + 全部逻辑线
        const virtualLines = [];
        Object.values(lineIdMapInfo).forEach(li => {
            if (!virtualLineByLineId[li.id]) virtualLines.push(li);
        });
        nodeValveVirtualLines.forEach(vl => virtualLines.push(vl));
        // findSharedPumps 的 isA2B 需要“带 dataObject 的线集合”判断两对象是否直接相邻；
        // 绘图线 lineInfo 不带 dataObject，这里统一投影出 { dataObject:{objFrom,objTo} }，
        // 逻辑线亦然（其 dataObject 已按有效端点构造）。
        virtualLinesForAdjacency = virtualLines.map(l => ({ dataObject: { objFrom: l.fromId, objTo: l.toId } }));

        // 3) 建虚拟邻接（线级 + 对象级；对象级由线级派生，保证两者同源一致）
        const pushToMap = (map, key, val) => {
            if (!key) return;
            if (!map[key]) map[key] = [];
            map[key].push(val);
        };
        virtualLines.forEach(l => {
            pushToMap(vObjRelLinesMap, l.fromId, l);
            pushToMap(vObjRelLinesMap, l.toId, l);
            pushToMap(vObjRelObjsMap, l.fromId, l.toId);
            pushToMap(vObjRelObjsMap, l.toId, l.fromId);
        });
    };

    // 为公共水阀查找准备每条逻辑路径上的完整阀门集合（含节点阀链路内阀门）
    const preparePublicValveSearchContexts = () => {
        Object.values(lineIdMapInfo).forEach(lineInfo => {
            const valveMap = new Map();
            [...(lineInfo.onOffPassByObjs ?? []), ...(lineInfo.regulatingPassByObjs ?? [])].forEach(obj =>
                valveMap.set(obj.id, obj)
            );
            const context = lineInfo.nodeValveContext;
            if (!lineInfo.simulation9Type && context?.topologyValid) {
                context.nodeValveObjs?.forEach(obj => valveMap.set(obj.id, obj));
                context.lineIds?.forEach(lineId => {
                    const pathLineInfo = lineIdMapInfo[lineId];
                    [...(pathLineInfo?.onOffPassByObjs ?? []), ...(pathLineInfo?.regulatingPassByObjs ?? [])].forEach(
                        obj => valveMap.set(obj.id, obj)
                    );
                });
            }
            lineInfo.publicValveObjs = Array.from(valveMap.values());
        });
    };

    // 说明：原“节点型水阀路径方案”旁路机制（prepareNodeValveVirtualRelations /
    // getPumpRelationOptions / findAdditionalPumpFlowOptions）已被 prepareVirtualTopology 取代：
    // 链路折叠为逻辑线后，规则1—5 直接经由虚拟邻接看到阀后的泵，
    // 无需再单独生成“附加方案”，也就不会再出现“阀后泵找不到”的不兼容。

    // ==================== 找泵规则（以 useLineFlow.js 为准，静态适配） ====================

    const resolveFlowAB = (srcLineInfo, dir) => {
        const { fromId } = srcLineInfo;
        const { toId } = srcLineInfo;
        if (dir === FLOW_DIRS.F) {
            return { aId: fromId, bId: toId };
        }
        return { aId: toId, bId: fromId };
    };

    // 规则2（与旧消费侧 useLineFlow.js findRelPumpsWithRule2 口径一致）
    // A/B 端点由 srcLineInfo.enableDir 决定：enableDir==='F' → a=fromId,b=toId，否则 → a=toId,b=fromId
    // （含 enableDir==='BOTH'/未定义走 else 分支的旧语义）。寻泵结果与旧版一致为“构建期静态”：
    // 不随当前工况 curDir 变化，同一线的所有工况共用同一组候选泵。
    // 方向过滤：A 侧邻线须“流入 A”(isToA)、B 侧邻线须“从 B 流出”(isFromB)——按邻线自身
    // enableDir ?? defaultDir 判定（邻线 enableDir==='BOTH' 视为放行），
    // 排除“从 A 外流的分支泵/向 B 注入的泵”这类不驱动本线流向的候选。
    const findRelPumpsWithRule2 = srcLineInfo => {
        let aObjId = null;
        let bObjId = null;
        if (srcLineInfo.enableDir === FLOW_DIRS.F) {
            aObjId = srcLineInfo.fromId;
            bObjId = srcLineInfo.toId;
        } else {
            aObjId = srcLineInfo.toId;
            bObjId = srcLineInfo.fromId;
        }
        const srcGraphCode = srcLineInfo.graphCode;
        const arr = [];
        const aObj = idMapObj[aObjId];
        const bObj = idMapObj[bObjId];
        if (!aObj || !bObj) return arr;

        const isAHeatExchanger = aObj.classCode === HEAT_EXCHANGER_CODE;
        const isBHeatExchanger = bObj.classCode === HEAT_EXCHANGER_CODE;

        getLinesByLinkObj(aObjId)?.forEach(line => {
            const lineInfo = getLineInfoById(line.id);
            if (!lineInfo) return;
            const { fromId, toId, graphCode, relCode, enableDir, defaultDir } = lineInfo;
            if (isAHeatExchanger && !isSameSideLine(aObjId, srcLineInfo, lineInfo)) return;
            if (srcGraphCode === graphCode && graphCodeForPumps?.includes(graphCode) && inValidRelCodes(relCode)) {
                const dir = enableDir ?? defaultDir;
                const isToA =
                    enableDir === FLOW_DIRS.BOTH || isSameEndpoint(dir === FLOW_DIRS.F ? toId : fromId, aObjId);
                if (!isToA) return;
                const targetId = isSameEndpoint(fromId, aObjId) ? toId : fromId;
                const targetObj = idMapObj[targetId];
                if (targetObj && isWaterPump(targetObj)) arr.push(targetObj);
            }
        });

        getLinesByLinkObj(bObjId)?.forEach(line => {
            const lineInfo = getLineInfoById(line.id);
            if (!lineInfo) return;
            const { fromId, toId, graphCode, relCode, enableDir, defaultDir } = lineInfo;
            if (isBHeatExchanger && !isSameSideLine(bObjId, srcLineInfo, lineInfo)) return;
            if (srcGraphCode === graphCode && graphCodeForPumps?.includes(graphCode) && inValidRelCodes(relCode)) {
                const dir = enableDir ?? defaultDir;
                const isFromB =
                    enableDir === FLOW_DIRS.BOTH || isSameEndpoint(dir === FLOW_DIRS.F ? fromId : toId, bObjId);
                if (!isFromB) return;
                const targetId = isSameEndpoint(fromId, bObjId) ? toId : fromId;
                const targetObj = idMapObj[targetId];
                if (targetObj && isWaterPump(targetObj)) arr.push(targetObj);
            }
        });
        return arr;
    };

    // 规则3
    const findRelPumpsWithRule3 = lineInfo => {
        const { id, fromId, toId, graphCode, relCode } = lineInfo;
        if (!graphCodeForPumps.includes(graphCode) || !inValidRelCodes(relCode)) return [];
        const arr = [];
        const aObj = idMapObj[fromId];
        const bObj = idMapObj[toId];
        if (!aObj || !bObj) return arr;
        const isADividerOrCollector = isDividerOrCollector(aObj);
        const isBDividerOrCollector = isDividerOrCollector(bObj);
        const targetId = !isADividerOrCollector ? fromId : !isBDividerOrCollector ? toId : null;
        if (!targetId) return arr;
        const targetObj = idMapObj[targetId];

        getLinesByLinkObj(targetObj)?.forEach(l => {
            const lInfo = getLineInfoById(l.id);
            if (l.id === id || !lInfo) return;
            const { fromId: _fromId, toId: _toId, graphCode: _graphCode, relCode: _relCode } = lInfo;
            if (!graphCodeForPumps.includes(_graphCode) || !inValidRelCodes(_relCode)) return;
            let otherObjId =
                targetObj.nodeId && targetObj.classCode === AC_ZONE_CODE
                    ? targetObj.nodeId === idMapObj[_fromId]?.nodeId
                        ? _toId
                        : targetObj.nodeId === idMapObj[_toId]?.nodeId
                        ? _fromId
                        : null
                    : targetId === _fromId
                    ? _toId
                    : targetId === _toId
                    ? _fromId
                    : null;
            const otherObj = idMapObj[otherObjId];
            if (!otherObj || !isDividerOrCollector(otherObj)) return;
            getLinesByLinkObj(otherObjId)?.forEach(l2 => {
                const l2Info = getLineInfoById(l2.id);
                if (l2.id === l.id || !l2Info) return;
                if (!graphCodeForPumps.includes(l2Info.graphCode) || !inValidRelCodes(l2Info.relCode)) return;
                const aObjl2 = idMapObj[l2Info.fromId];
                const bObjl2 = idMapObj[l2Info.toId];
                const nObj = !isDividerOrCollector(aObjl2) ? aObjl2 : !isDividerOrCollector(bObjl2) ? bObjl2 : null;
                if (nObj && isWaterPump(nObj)) arr.push(nObj);
            });
        });
        return arr;
    };

    // 规则4
    const findRelPumpsWithRule4 = lineInfo => {
        const { id, fromId, toId, defaultDir } = lineInfo;
        let arr = [];
        const aObj = idMapObj[fromId];
        const bObj = idMapObj[toId];
        if (!aObj || !bObj || !isDividerOrCollector(aObj) || aObj.classCode !== bObj.classCode) return arr;

        let targetId = defaultDir === FLOW_DIRS.F ? fromId : toId;
        if (aObj.classCode === WATER_DIVIDER_CLASSCODE) {
            targetId = defaultDir === FLOW_DIRS.F ? toId : fromId;
        }
        getLinesByLinkObj(targetId)?.forEach(l => {
            const theLineInfo = getLineInfoById(l.id);
            if (l.id === id || !theLineInfo) return;
            const otherObjId = getOtherLineObjIdByIdentity(theLineInfo, targetId);
            const otherObj = idMapObj[otherObjId];
            if (!otherObj) return;
            if (isWaterPump(otherObj)) {
                arr.push(otherObj);
            } else if (otherObj.classCode === AC_ZONE_CODE) {
                const relPumps = findRelPumpsWithRule3(theLineInfo);
                if (relPumps?.length) arr = arr.concat(relPumps);
            }
        });
        return arr;
    };

    // 规则5
    const findRelPumpsWithRule5 = (lineInfo, heatExchangerId) => {
        const arr = [];
        getLinesByLinkObj(heatExchangerId)?.forEach(l => {
            if (l.id === lineInfo.id) return;
            const targetLineInfo = getLineInfoById(l.id);
            if (
                targetLineInfo &&
                targetLineInfo.graphCode === 'HeatWaterLoop' &&
                isSameSideLine(heatExchangerId, lineInfo, targetLineInfo)
            ) {
                const otherObj = idMapObj[getOtherLineObjId(targetLineInfo, heatExchangerId)];
                if (otherObj && isWaterPump(otherObj)) arr.push(otherObj);
            }
        });
        return arr;
    };

    // 规则2/3/4 主入口（规则2 内部按 srcLineInfo.enableDir 静态判定流向，不依赖 curDir）
    const findRelPumpsMain = srcLineInfo => {
        let arr = findRelPumpsWithRule2(srcLineInfo);
        if (!arr?.length) arr = findRelPumpsWithRule3(srcLineInfo);
        if (!arr?.length) arr = findRelPumpsWithRule4(srcLineInfo);
        return arr;
    };

    // ==================== 公共阀查找（静态，按当前工况方向） ====================

    const isPublicValveSearchLineExcluded = (srcLineInfo, targetLineId) => {
        return targetLineId === srcLineInfo.id || srcLineInfo.publicValveExcludedLineIds?.includes(targetLineId);
    };

    const findToFromLines = ({
        srcLineInfo,
        srcId,
        type = 'TO',
        hasCityConpPoint,
        curOperatingCondition,
        poolLines // 可选: 预先按工况 cond 过滤得的候选(与旧 _relA/_relB 等价,通常是邻线的子集)。缺省用 srcId 全部邻线。
    }) => {
        const arr = [];
        const _isLikeHeatWaterLoop = isLikeHeatWaterLoop(srcLineInfo.graphCode);
        const isHeatExchanger = idMapObj[srcId]?.classCode === HEAT_EXCHANGER_CODE;

        const pool = poolLines ? poolLines : getLinesByLinkObj(srcId) || [];
        pool.forEach(l => {
            const theLineInfo = getLineInfoById(l.id || l);
            if (!theLineInfo || isPublicValveSearchLineExcluded(srcLineInfo, theLineInfo.id)) return;
            const { graphCode, relCode, enableDir } = theLineInfo;
            if (graphCode !== srcLineInfo.graphCode || !inValidRelCodes(relCode)) return;

            if (isHeatExchanger) {
                const srcAnchorCode =
                    srcId === srcLineInfo.fromId
                        ? srcLineInfo.fromAnchorCode
                        : srcId === srcLineInfo.toId
                        ? srcLineInfo.toAnchorCode
                        : null;
                const theLineAnchorCode =
                    srcId === theLineInfo.fromId
                        ? theLineInfo.fromAnchorCode
                        : srcId === theLineInfo.toId
                        ? theLineInfo.toAnchorCode
                        : null;
                if (srcAnchorCode && theLineAnchorCode) {
                    const srcSide = srcAnchorCode.charAt(0);
                    const theSide = theLineAnchorCode.charAt(0);
                    if (srcSide && theSide && theSide !== srcSide) return;
                }
            }

            if (!curOperatingCondition && enableDir === FLOW_DIRS.BOTH) {
                // 双向线：端点判定同样按“同一打包节点的 ACZone 成员视为同一端点”
                if (isSameEndpoint(srcId, theLineInfo.toId) || isSameEndpoint(srcId, theLineInfo.fromId))
                    arr.push(theLineInfo);
                return;
            }

            let theLineDir = enableDir;
            if (curOperatingCondition) {
                // 方向解析与算法内其它取方向处保持一致：有工况属性 → 该工况方向；无工况属性 → 静态默认方向。
                // 不能沿用 enableDir：它是“所有情形方向的聚合”，多方向时是 BOTH，被当成方向用会误判为反向。
                theLineDir = getLineDirByCondition(theLineInfo, curOperatingCondition) ?? theLineInfo.defaultDir;
            }
            let targetId = theLineDir === FLOW_DIRS.F ? theLineInfo.toId : theLineInfo.fromId;
            let oppositeSideId = theLineDir === FLOW_DIRS.F ? theLineInfo.fromId : theLineInfo.toId;
            if (type === 'FROM') {
                const midVal = targetId;
                targetId = oppositeSideId;
                oppositeSideId = midVal;
            }
            if (!isSameEndpoint(targetId, srcId)) return;

            if (_isLikeHeatWaterLoop) {
                const oppositeSideObj = idMapObj[oppositeSideId];
                if (hasCityConpPoint) {
                    if (!isLikeCityConpPoint(oppositeSideObj?.classCode)) return;
                } else {
                    if (isLikeCityConpPoint(oppositeSideObj?.classCode)) return;
                }
            }
            arr.push(theLineInfo);
        });
        return arr;
    };

    const findRelLinesByCond = (relALines, targetLineInfo, curOperatingCondition) => {
        return relALines?.filter(l => {
            if (isPublicValveSearchLineExcluded(targetLineInfo, l.id)) return false;
            const theLineInfo = getLineInfoById(l.id);
            if (!theLineInfo) return false;
            return (
                (theLineInfo.hasOperatingCondition && theLineInfo.conditionMapDir?.[curOperatingCondition]) ||
                !theLineInfo.hasOperatingCondition
            );
        });
    };

    const resolvePublicValveObjs = targetALines => {
        if (!targetALines?.length) return [];
        const passByObjs =
            targetALines[0].publicValveObjs ??
            [...(targetALines[0].onOffPassByObjs ?? [])].concat(targetALines[0].regulatingPassByObjs ?? []);
        const targetPassBys = [];
        passByObjs.forEach(passByObj => {
            if (targetALines.every(obj => lineContainPassBy(obj, passByObj))) targetPassBys.push(passByObj);
        });
        return targetPassBys;
    };

    // 连接 x、y 的所有虚拟线上“共同存在”的节点阀（只认折叠成功的逻辑线；绘图线不参与）。
    // 任一段无直连线或交集为空 → 该段不追加任何阀门（保守，避免过度约束）。
    const commonNodeValvesBetween = (xId, yId) => {
        if (!xId || !yId || isSameEndpoint(xId, yId)) return [];
        const connectingLines = (getLinesByLinkObj(xId) ?? []).filter(
            l => isSameEndpoint(l.fromId, yId) || isSameEndpoint(l.toId, yId)
        );
        if (!connectingLines.length) return [];
        // 只有折叠成功的逻辑线才携带“节点阀”语义；拓扑失败链路虽留有 nodeValveObjs，但其无效，不得生效。
        const valveSets = connectingLines.map(
            line =>
                new Set(
                    line?.isNodeValveVirtualLine && line.nodeValveContext?.topologyValid
                        ? (line.nodeValveContext.nodeValveObjs ?? []).map(obj => obj.id)
                        : []
                )
        );
        return [...valveSets[0]].filter(id => valveSets.slice(1).every(set => set.has(id)));
    };

    // 节点阀路径方案的私有节点阀：把「有效端点 A → 泵(1|2 台) → 有效端点 B」相邻两两之间的
    // 共同节点阀并起来。只对节点阀链路(逻辑线)有结果，普通绘图线恒为空 → 无节点阀的图输出不变。
    const collectNodeValvePathValves = (aId, bId, pumpIds) => {
        const stops = [];
        [aId, ...pumpIds, bId].forEach(id => {
            if (id && stops[stops.length - 1] !== id) stops.push(id);
        });
        const result = new Set();
        for (let i = 0; i < stops.length - 1; i += 1) {
            commonNodeValvesBetween(stops[i], stops[i + 1]).forEach(id => result.add(id));
        }
        return Array.from(result);
    };

    // 取“参与规则计算的线”：链路绘图线 → 其折叠出的逻辑线(端点即有效端点)；
    // 其余线 → 自身。逻辑线的 fromId/toId 已是有效端点，无需再逐处重建 effective 视图。
    const getRuleLine = srcLineInfo => virtualLineByLineId[srcLineInfo.id] ?? srcLineInfo;

    const isCityHeatPumpFree = lineInfo => {
        const fromObj = idMapObj[lineInfo.effectiveFromId ?? lineInfo.fromId];
        const toObj = idMapObj[lineInfo.effectiveToId ?? lineInfo.toId];
        return fromObj && toObj && isCityHeatLineShipe(fromObj, toObj);
    };

    // 汇总某线某工况下的各类静态条件设备
    const collectConditionSets = (srcLineInfo, curDir, curOperatingCondition) => {
        const results = {
            selfValveIds: [],
            publicValveIds: [],
            pumpGroups: [],
            // 与 pumpGroups 下标对齐：每个泵方案的私有节点阀（节点阀路径上的阀只约束所属方案）
            flowPlans: [],
            dependenceLineIds: srcLineInfo.dependenceLineIds ?? [],
            unconditional: false,
            // 需判泵却探测不到任何泵（原始消费逻辑 needJuddgePumpOpen && relPumps 空 => 不流）
            needPumpButNone: false
        };

        // 情况9：凝结水管依赖线
        if (srcLineInfo.simulation9Type === S9_TYPE.HEAT_EXCHANGER_2_STEAM_HEATING_PIPE) {
            results.dependenceLineIds = srcLineInfo.dependenceLineIds ?? [];
            return results;
        }

        // 节点阀链路阀门作为公共条件
        const { nodeValveContext } = srcLineInfo;
        const selfValveSet = new Set();
        [...(srcLineInfo.onOffPassByObjs ?? []), ...(srcLineInfo.regulatingPassByObjs ?? [])].forEach(obj =>
            selfValveSet.add(obj.id)
        );
        if (!srcLineInfo.simulation9Type && nodeValveContext?.topologyValid) {
            nodeValveContext.nodeValveObjs?.forEach(obj => selfValveSet.add(obj.id));
        }
        results.selfValveIds = Array.from(selfValveSet);

        // 泵方案（既有 + 节点阀路径方案 OR）。collectPump 直接返回各可用泵的 OR 组条件({deviceIds,activationMode:'ALL_ON'})。
        // 注:下层原返回的 needPump 布尔字段全模块无消费(上层只取 pumpGroups,由 needJuddgePumpOpen && len===0 决定断流),故移除该死字段。
        results.pumpGroups = collectPumpOptionsForConditions(srcLineInfo, curDir);

        // 公共阀（按当前工况方向查找）
        if (
            isPairedLine(srcLineInfo.graphCode) &&
            inValidRelCodes(srcLineInfo.relCode) &&
            !srcLineInfo.simulation9Type
        ) {
            const ruleLine = getRuleLine(srcLineInfo);
            const { aId, bId } = resolveFlowAB(ruleLine, curDir);
            const fromObj = idMapObj[aId];
            const toObj = idMapObj[bId];
            const hasCityConpPoint = isLikeCityConpPoint(fromObj?.classCode) || isLikeCityConpPoint(toObj?.classCode);

            const publicSet = new Set();
            if (srcLineInfo.hasOperatingCondition) {
                // 与旧消费逻辑对齐:先用 findRelLinesByCond 过滤掉“带别的工况 / 本工况不可行”的邻线,
                // 仅以这些候选再去找 toA/fromB公共阀,避免把仅其它工况才成立的线也纳入。
                const _relALines = findRelLinesByCond(getLinesByLinkObj(aId), ruleLine, curOperatingCondition);
                const _relBLines = findRelLinesByCond(getLinesByLinkObj(bId), ruleLine, curOperatingCondition);
                const toALines = findToFromLines({
                    srcLineInfo: ruleLine,
                    srcId: aId,
                    hasCityConpPoint,
                    curOperatingCondition,
                    poolLines: _relALines
                });
                const fromBLines = findToFromLines({
                    srcLineInfo: ruleLine,
                    srcId: bId,
                    type: 'FROM',
                    hasCityConpPoint,
                    curOperatingCondition,
                    poolLines: _relBLines
                });
                resolvePublicValveObjs(toALines).forEach(o => publicSet.add(o.id));
                resolvePublicValveObjs(fromBLines).forEach(o => publicSet.add(o.id));
            } else {
                const toALines = findToFromLines({ srcLineInfo: ruleLine, srcId: aId, hasCityConpPoint });
                const fromBLines = findToFromLines({
                    srcLineInfo: ruleLine,
                    srcId: bId,
                    type: 'FROM',
                    hasCityConpPoint
                });
                resolvePublicValveObjs(toALines).forEach(o => publicSet.add(o.id));
                resolvePublicValveObjs(fromBLines).forEach(o => publicSet.add(o.id));
            }
            results.publicValveIds = Array.from(publicSet);
        }

        // 节点阀路径方案：为每个泵候选补出「该泵与有效端点之间通路上共同存在的节点阀」。
        // 语义见 PRD：节点型水阀路径上的阀门只约束所属方案（与公共阀口径正交）。
        if (results.pumpGroups.length) {
            const planRuleLine = getRuleLine(srcLineInfo);
            const { aId: planAId, bId: planBId } = resolveFlowAB(planRuleLine, curDir);
            results.flowPlans = results.pumpGroups.map(pumpGroup => ({
                pumpIds: pumpGroup.deviceIds ?? [],
                nodeValveIds: collectNodeValvePathValves(planAId, planBId, pumpGroup.deviceIds ?? [])
            }));
        }

        // 需判泵却未取到任何 pump 方案（含仅有自身/公共阀而无公共泵可寻）：
        // 原始逻辑 needJuddgePumpOpen=true 且 relPumps 空 → pumpsOpend=false → 一律不流(与阀门无关)。
        // 注:供热板换-市政段已在建线前置把 needJuddgePumpOpen 定为 false,故此处天然不触发,无需额外开关。
        const pumpNone = srcLineInfo.needJuddgePumpOpen === true && results.pumpGroups.length === 0;
        const allEmpty =
            !results.selfValveIds.length &&
            !results.publicValveIds.length &&
            !results.pumpGroups.length &&
            !results.dependenceLineIds.length;
        if (pumpNone) {
            // 需判泵却空泵 → 不可流（连自身/公共阀开着也不放行，与旧 isShouldFlow 一致）
            results.needPumpButNone = true;
        } else if (allEmpty) {
            // 确为无需判泵且无任何条件的空线 → 直通流
            results.unconditional = true;
        }
        return results;
    };

    // 泵方案：经由虚拟拓扑执行既有找泵规则1—5（链路已折叠为逻辑线，阀后的泵可被正常识别）。
    // 返回 pumpGroups(数组):可用泵的 OR 组条件;为空则上层视需要 pump 与否决定断流/通流。
    const collectPumpOptionsForConditions = (srcLineInfo, curDir) => {
        const pumpGroups = [];
        if (!srcLineInfo.needJuddgePumpOpen) {
            return pumpGroups;
        }

        const ruleLine = getRuleLine(srcLineInfo);
        const { aId, bId } = resolveFlowAB(ruleLine, curDir);
        const aObj = idMapObj[aId];
        const bObj = idMapObj[bId];
        if (!aObj || !bObj) return pumpGroups;

        // 两端都是水泵：都开才流
        if (isWaterPump(aObj) || isWaterPump(bObj)) {
            const allIds = [];
            if (isWaterPump(aObj)) allIds.push(aObj.id);
            if (isWaterPump(bObj)) allIds.push(bObj.id);
            if (allIds.length) pumpGroups.push({ deviceIds: allIds, activationMode: 'ALL_ON' });
            return pumpGroups;
        }
        if (isCityHeatPumpFree(ruleLine)) {
            return pumpGroups;
        }

        const fromObjRaw = idMapObj[srcLineInfo.fromId];
        const toObjRaw = idMapObj[srcLineInfo.toId];
        if (!isWaterPump(fromObjRaw) && !isWaterPump(toObjRaw)) {
            // 对象级邻接同样取虚拟拓扑：使“泵在节点阀之后”时仍能被当作 A/B 的邻接设备。
            // isA2B 的邻接判定传入虚拟线集合，保持“两泵直接相连”的口径与内联阀建模一致。
            let pumps =
                findSharedPumps(
                    getLinkObjIdsByIdentity(aId),
                    getLinkObjIdsByIdentity(bId),
                    idMapObj,
                    virtualLinesForAdjacency
                ) || [];
            if (!pumps?.length) {
                if (isDividerOrCollector(aObj) || isDividerOrCollector(bObj)) {
                    // 规则2 内部按 enableDir 静态判定流向（对齐旧版），与当前工况 curDir 无关
                    pumps = findRelPumpsMain(ruleLine);
                } else if (isPlugAndHeatExchanger(aObj, bObj)) {
                    const heatExchangerId =
                        aObj.classCode === HEAT_EXCHANGER_CODE
                            ? aId
                            : bObj.classCode === HEAT_EXCHANGER_CODE
                            ? bId
                            : null;
                    pumps = heatExchangerId ? findRelPumpsWithRule5(ruleLine, heatExchangerId) : [];
                }
            }
            (pumps ?? []).forEach(item => {
                if (Array.isArray(item)) {
                    pumpGroups.push({ deviceIds: item.map(o => o.id), activationMode: 'ALL_ON' });
                } else if (item?.id) {
                    pumpGroups.push({ deviceIds: [item.id], activationMode: 'ALL_ON' });
                }
            });
        }
        return pumpGroups;
    };

    // ==================== ruleGroup 生成 ====================

    const buildModeRuleGroups = (srcLineInfo, mode) => {
        const curOperatingCondition = mode === DEFAULT_MODE ? null : String(mode);
        const isCurCondValid = OPERATING_CONDITION_ATTRIBUTES_SCOPE.includes(curOperatingCondition);
        const direction = srcLineInfo.conditionMapDir?.[curOperatingCondition] || srcLineInfo.defaultDir;

        // 情况9特殊
        if (srcLineInfo.simulation9Type === S9_TYPE.HEAT_EXCHANGER_2_STEAM_HEATING_PIPE) {
            const depIds = srcLineInfo.dependenceLineIds ?? [];
            return {
                mode,
                direction,
                groups: depIds.length
                    ? [{ direction, unconditional: false, lineDependenceIds: depIds }]
                    : [{ direction, unconditional: false, resolved: false, reason: '无依赖线可流动' }]
            };
        }

        // 有工况但当前工况无效：视为无动画
        if (srcLineInfo.hasOperatingCondition && !isCurCondValid) {
            return { mode, direction, groups: [] };
        }

        const conditionSets = collectConditionSets(srcLineInfo, direction, curOperatingCondition);

        if (conditionSets.dependenceLineIds?.length) {
            return {
                mode,
                direction,
                groups: [{ direction, unconditional: false, lineDependenceIds: conditionSets.dependenceLineIds }]
            };
        }

        if (conditionSets.needPumpButNone) {
            // 需判泵却找不到泵 => 不可流（空 groups，求值器 groups.length===0 返回 needFlow:false）
            return { mode, direction, groups: [] };
        }

        if (conditionSets.unconditional) {
            return {
                mode,
                direction,
                groups: [{ direction, unconditional: true, conditions: [] }]
            };
        }

        // 基础 AND 条件：线自身途经阀 + 公共阀
        const baseConditions = [];
        if (conditionSets.selfValveIds.length) {
            baseConditions.push({ deviceIds: conditionSets.selfValveIds, activationMode: 'ALL_ON' });
        }
        if (conditionSets.publicValveIds.length) {
            baseConditions.push({ deviceIds: conditionSets.publicValveIds, activationMode: 'ALL_ON' });
        }

        const groups = [];
        if (conditionSets.pumpGroups.length) {
            const baseValveIds = new Set([...conditionSets.selfValveIds, ...conditionSets.publicValveIds]);
            conditionSets.pumpGroups.forEach((pumpGroup, planIndex) => {
                // 方案私有节点阀：只约束所属方案；已在全局 base（自身阀/公共阀）里的去重
                const planNodeValveIds = (conditionSets.flowPlans?.[planIndex]?.nodeValveIds ?? []).filter(
                    id => !baseValveIds.has(id)
                );
                groups.push({
                    direction,
                    unconditional: false,
                    conditions: [
                        ...baseConditions,
                        ...(planNodeValveIds.length ? [{ deviceIds: planNodeValveIds, activationMode: 'ALL_ON' }] : []),
                        pumpGroup
                    ]
                });
            });
        } else {
            groups.push({
                direction,
                unconditional: false,
                conditions: baseConditions
            });
        }

        return { mode, direction, groups };
    };

    const analyzeBuild = () => {
        prepareNodeValveContexts(); // 用原始邻接识别节点阀链路
        prepareVirtualTopology(); // 折叠链路 → 逻辑线 + 虚拟邻接
        preparePublicValveSearchContexts(); // 公共阀查找的每条路径阀门集合（含链路阀门）

        // 匹配情况9依赖线
        Object.values(lineIdMapInfo).forEach(lineInfo => {
            if (lineInfo.simulation9Type !== S9_TYPE.HEAT_EXCHANGER_2_STEAM_HEATING_PIPE) return;
            const fromObj = idMapObj[lineInfo.fromId];
            const toObj = idMapObj[lineInfo.toId];
            if (!fromObj || !toObj) return;
            const heatExchangerObjId = HEAT_EXCHANGER_CODE === fromObj.classCode ? fromObj.id : toObj.id;
            const relLineIds = objRelLinesMap[heatExchangerObjId]
                ?.filter(l => lineIdMapInfo[l.id]?.simulation9Type === S9_TYPE.VALUE_2_HEAT_EXCHANGER)
                ?.map(l => l.id);
            lineInfo.dependenceLineIds = relLineIds;
        });

        // 对每条线每个工况生成 ruleGroup
        Object.values(lineIdMapInfo).forEach(lineInfo => {
            const modes = lineInfo.operatingConditionValues?.size
                ? Array.from(lineInfo.operatingConditionValues)
                : [DEFAULT_MODE];
            const modesMap = {};
            modes.forEach(mode => {
                modesMap[mode] = buildModeRuleGroups(lineInfo, mode);
            });
            lineInfo.flowRulesByMode = modesMap;
        });

        return { lineIdInfo: lineIdMapInfo };
    };

    return {
        analyzeBuild,
        lineIdInfo: lineIdMapInfo,
        idMapObj,
        objRelLinesMap,
        objRelObjsMap,
        packNodeIdMap,
        prepareNodeValveContexts,
        prepareVirtualTopology,
        preparePublicValveSearchContexts,
        getLinesByLinkObj,
        isSameSideLine,
        findSharedPumps,
        isPairedLine,
        getLineDirByCondition,
        isLineFlowIntoObj,
        getOtherLineObjId,
        DEFAULT_MODE,
        FLOW_DIRS,
        S9_TYPE,
        OPERATING_CONDITION_ATTRIBUTES_SCOPE,
        lineTypesInPairs,
        graphCodeForPumps
    };
};

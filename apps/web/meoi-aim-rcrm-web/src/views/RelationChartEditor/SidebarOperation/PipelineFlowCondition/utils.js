import { cloneDeep } from 'yushu-js-utils';
import { DEFAULT_MODE } from './lineFlowShared';

export { DEFAULT_MODE };
export const OPERATING_MODE_NAMES = {
    1.1: '双工况主机蓄冰',
    1.2: '主机与融冰装置联合供冷',
    1.3: '融冰单独供冷',
    1.4: '主机单独供冷',
    1.5: '主机制冰兼联合供冷',
    2.1: '主机单独蓄冷',
    2.2: '蓄冷池单独放冷',
    2.3: '主机单独放冷',
    2.4: '蓄冷池与主机联合供冷',
    2.5: '主机蓄冷并供冷',
    3.1: '供冷',
    3.2: '供热'
};

export const FLOW_CONDITION_OPTIONS = [
    { value: 'ANY_ON', label: '任一开启', id: 'ANY_ON', name: '任一开启' },
    { value: 'ALL_ON', label: '全部开启', id: 'ALL_ON', name: '全部开启' }
];

export const DIRECTION_OPTIONS = [
    { value: 'F', label: '起点 → 终点', id: 'F', name: '起点 → 终点' },
    { value: 'T', label: '终点 → 起点', id: 'T', name: '终点 → 起点' }
];

const NODE_LIST_KEYS = ['equipmentNodeVos', 'groupVos', 'mainPipeVos', 'packNodeVos', 'areaVos'];

const getObjectName = object => {
    return object?.localName || object?.name || object?.digitalDeliveryName || object?.groupName || '';
};

const getNodeObject = node => node?.dataObject || {};

export const getLineOperatingModes = line => {
    return (line?.operatingModes || []).filter(mode => mode !== DEFAULT_MODE);
};

const createOption = ({ id, objectId, name, classCode, hostId }) => ({
    id,
    value: id,
    name,
    label: name,
    objectId,
    classCode,
    hostId
});

export const createRuleId = prefix => `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;

export const createEmptyCondition = () => ({
    id: createRuleId('condition'),
    deviceIds: [],
    activationMode: 'ANY_ON'
});

export const getEffectiveActivationMode = condition => {
    return condition?.deviceIds?.length === 1 ? 'ALL_ON' : condition?.activationMode;
};

// 规则组只承载“条件”：流向由工况级 directionOverride 承载，组上的 direction 一律剥离。
const normalizeRuleGroups = ruleGroups => {
    return cloneDeep(ruleGroups || []).map(group => {
        const normalized = {
            ...group,
            conditions: (group.conditions || []).map(condition => ({
                ...condition,
                activationMode: getEffectiveActivationMode(condition)
            }))
        };
        delete normalized.direction;
        return normalized;
    });
};

export const createEmptyRuleGroup = () => ({
    id: createRuleId('rule'),
    conditions: [createEmptyCondition()]
});

export const buildChartContext = (data, lineFlowParser) => {
    const originData = data || {};
    const hostMap = new Map();
    const objectMap = new Map();
    const conditionOptionMap = new Map();
    const anchorParentMap = new Map();
    // 打包节点（packNode）的 items 是业务对象、图上只显示其宿主节点，
    // 因此端点身份也要像锚点一样归到宿主，避免同一设备出现多种身份。
    const packParentMap = new Map();

    // 图上可见设备的“归一身份”：优先业务对象 id；节点没有 dataObject.id 时（例如部分 packNode）
    // 退化用图上节点 id，保证同一个设备只产生一个端点身份，不会因 items 数量而重复。
    const getHostIdentityId = hostInfo => hostInfo?.objectId || hostInfo?.hostId || '';

    const addConditionObject = (object, hostId = null) => {
        if (!object?.id) return;
        if (conditionOptionMap.has(object.id)) {
            const existed = conditionOptionMap.get(object.id);
            if (!existed.hostId && hostId) existed.hostId = hostId;
            return;
        }
        const name = getObjectName(object) || `未命名设备（${String(object.id).slice(-6)}）`;
        const option = createOption({
            id: object.id,
            objectId: object.id,
            name,
            classCode: object.classCode || '',
            hostId
        });
        conditionOptionMap.set(object.id, option);
        objectMap.set(object.id, object);
    };

    const addAnchorParentMappings = (node, hostInfo) => {
        if (!hostInfo?.objectId || !node?.anchor2EquipmentNodeList) return;
        Object.values(node.anchor2EquipmentNodeList).forEach(anchorMap => {
            Object.values(anchorMap || {}).forEach(anchorNodes => {
                (anchorNodes || []).forEach(anchorNode => {
                    const childObjectId = anchorNode?.dataObject?.id || anchorNode?.dataObjectId;
                    if (childObjectId) anchorParentMap.set(childObjectId, hostInfo);
                });
            });
        });
    };

    // 把一个“裸端点 id”归一到图上可见设备的身份 id（业务对象 id 优先，退化为图上节点 id）。
    // 与线上 fromObjectId / toObjectId 的推导共用同一批映射，保证口径一致。
    // 供“点击管道后按两端设备反推候选”的兜底链使用：旧图数据可能在渲染前重建过管线 id，
    // 此时按身份匹配找不到业务线，只能拿模型数据里的裸 objFrom / objTo 再归一到宿主。
    const resolveEndpointIdentity = rawId => {
        if (!rawId) return '';
        const raw = String(rawId);
        return (
            getHostIdentityId(anchorParentMap.get(raw)) ||
            getHostIdentityId(packParentMap.get(raw)) ||
            getHostIdentityId(hostMap.get(raw)) ||
            raw
        );
    };

    NODE_LIST_KEYS.forEach(key => {
        (originData[key] || []).forEach(node => {
            const object = getNodeObject(node);
            const hostId = node?.id || object?.id || node?.dataObjectId;
            if (!hostId) return;
            const hostInfo = {
                hostId,
                objectId: object?.id || '',
                name: getObjectName(object) || `未命名设备（${String(node.id).slice(-6)}）`,
                classCode: object.classCode || node.objClassCode || '',
                object,
                node
            };
            hostMap.set(hostId, hostInfo);
            if (object?.id) {
                objectMap.set(object.id, object);
                addConditionObject(object, hostId);
            }
            // 打包节点中的 items 是业务对象，但图上只显示其宿主节点。保留业务对象 ID，
            // 同时把宿主 ID 记录为图上定位依据，避免出现“设备…xxxxxx”。
            (object.items || []).forEach(item => {
                addConditionObject(item, hostId);
                objectMap.set(item.id, item);
                // 与锚点同口径：打包设备内部的业务对象端点身份归到图上可见的宿主
                if (item.id) packParentMap.set(item.id, hostInfo);
            });
            addAnchorParentMappings(node, hostInfo);
        });
    });

    (originData.passByVos || []).forEach(node => addConditionObject(getNodeObject(node), node.id));

    const lines = (originData.lineVos || []).map(line => {
        const parsedLineInfo = lineFlowParser?.lineIdInfo?.value?.[line.id];
        const firstRelation = line.dataObjectAll?.[0] || line.dataObject || {};
        const rawFromHostId = line.from?.hostId || '';
        const rawToHostId = line.to?.hostId || '';
        const rawFromObjectId = firstRelation.objFrom || hostMap.get(rawFromHostId)?.objectId || '';
        const rawToObjectId = firstRelation.objTo || hostMap.get(rawToHostId)?.objectId || '';
        // 与业务层 useLineFlow 的锚点归一规则保持一致：组合设备内部锚点对象
        // 应归属到图上可见的父设备，否则名称、拓扑和规则判断都会错位。
        const fromAnchorParent = anchorParentMap.get(rawFromObjectId);
        const toAnchorParent = anchorParentMap.get(rawToObjectId);
        // 算法层已把锚点端点的 objFrom/objTo 改写为宿主，但打包设备的 items 仍以自身 id 出现，
        // 这里补一次“打包归一”，使端点身份与图上可见设备保持一致。
        const baseFromObjectId = parsedLineInfo?.fromId || fromAnchorParent?.objectId || rawFromObjectId || '';
        const baseToObjectId = parsedLineInfo?.toId || toAnchorParent?.objectId || rawToObjectId || '';
        const fromPackParent = packParentMap.get(baseFromObjectId);
        const toPackParent = packParentMap.get(baseToObjectId);
        const fromInfo = fromAnchorParent || fromPackParent || hostMap.get(rawFromHostId);
        const toInfo = toAnchorParent || toPackParent || hostMap.get(rawToHostId);
        const fromHostId =
            fromAnchorParent?.hostId || fromPackParent?.hostId || rawFromHostId || fromInfo?.hostId || '';
        const toHostId = toAnchorParent?.hostId || toPackParent?.hostId || rawToHostId || toInfo?.hostId || '';
        const fromObjectId = getHostIdentityId(fromPackParent) || baseFromObjectId || getHostIdentityId(fromInfo) || '';
        const toObjectId = getHostIdentityId(toPackParent) || baseToObjectId || getHostIdentityId(toInfo) || '';
        return {
            ...line,
            rawFromHostId,
            rawToHostId,
            rawFromObjectId,
            rawToObjectId,
            fromHostId,
            toHostId,
            fromObjectId,
            toObjectId,
            fromName:
                fromInfo?.name ||
                getObjectName(objectMap.get(fromObjectId)) ||
                `设备…${String(fromObjectId || fromHostId).slice(-6)}`,
            toName:
                toInfo?.name ||
                getObjectName(objectMap.get(toObjectId)) ||
                `设备…${String(toObjectId || toHostId).slice(-6)}`,
            operatingModes: lineFlowParser?.getLineFlowModes?.(line.id) || [DEFAULT_MODE]
        };
    });

    const endpointMap = new Map();
    lines.forEach(line => {
        [
            { hostId: line.fromHostId, objectId: line.fromObjectId, name: line.fromName },
            { hostId: line.toHostId, objectId: line.toObjectId, name: line.toName }
        ].forEach(endpoint => {
            // 端点身份以“图上可见设备的业务对象 id”为准（锚点/打包已归一）；
            // hostId 只用于画布定位，避免同一设备因 hostId 口径不同而重复出现。
            const identityId = endpoint.objectId || endpoint.hostId;
            if (!identityId || endpointMap.has(identityId)) return;
            const hostInfo = hostMap.get(endpoint.hostId);
            endpointMap.set(
                identityId,
                createOption({
                    id: identityId,
                    objectId: endpoint.objectId || identityId,
                    name: endpoint.name,
                    classCode: hostInfo?.classCode || objectMap.get(endpoint.objectId)?.classCode || '',
                    hostId: endpoint.hostId
                })
            );
        });
    });

    return {
        data: originData,
        lines,
        lineFlowParser,
        hostMap,
        objectMap,
        resolveEndpointIdentity,
        endpointOptions: [...endpointMap.values()].sort((a, b) => a.label.localeCompare(b.label, 'zh-CN')),
        conditionOptions: [...conditionOptionMap.values()].sort((a, b) => a.label.localeCompare(b.label, 'zh-CN'))
    };
};

export const findDirectLines = (context, firstEndpointId, secondEndpointId) => {
    if (!firstEndpointId || !secondEndpointId || firstEndpointId === secondEndpointId) return [];
    return context.lines.filter(line => {
        // 端点身份优先按业务对象 id 比较（锚点/打包设备已归一到图上可见宿主），
        // hostId 仅作为异常数据的兼容兜底。
        const byObjectId =
            (line.fromObjectId === firstEndpointId && line.toObjectId === secondEndpointId) ||
            (line.fromObjectId === secondEndpointId && line.toObjectId === firstEndpointId);
        if (byObjectId) return true;
        return (
            (line.fromHostId === firstEndpointId && line.toHostId === secondEndpointId) ||
            (line.fromHostId === secondEndpointId && line.toHostId === firstEndpointId)
        );
    });
};

const getDirectionLabel = (line, direction) => {
    if (direction === 'T') return `${line.toName} → ${line.fromName}`;
    return `${line.fromName} → ${line.toName}`;
};

export const buildLineModes = (context, line) => {
    const modes = context.lineFlowParser?.getLineFlowModes?.(line.id) || [DEFAULT_MODE];
    return [...modes]
        .sort((a, b) => {
            if (a === DEFAULT_MODE) return -1;
            if (b === DEFAULT_MODE) return 1;
            return a.localeCompare(b, 'zh-CN', { numeric: true });
        })
        .map(mode => {
            const analysis = context.lineFlowParser?.analyzeOriginalFlowConditions?.(line.id, mode) || {
                direction: 'F',
                groups: [],
                resolved: false,
                reason: '未获取到 useLineFlow 解析结果'
            };
            const originalGroups = analysis.groups.length
                ? analysis.groups.map((group, index) => ({
                      id: `original-${mode}-${index}`,
                      direction: group.direction || analysis.direction || 'F',
                      directionLabel: getDirectionLabel(line, group.direction || analysis.direction || 'F'),
                      conditions: cloneDeep(group.conditions || []),
                      unconditional: Boolean(group.unconditional),
                      unresolved: false,
                      reason: ''
                  }))
                : [
                      {
                          id: `original-${mode}-unresolved`,
                          direction: analysis.direction || 'F',
                          directionLabel: getDirectionLabel(line, analysis.direction || 'F'),
                          conditions: [],
                          unconditional: false,
                          unresolved: true,
                          reason: analysis.reason || '暂未识别到流动规则'
                      }
                  ];
            const directions = [...new Set(originalGroups.map(group => group.direction))];
            return {
                mode,
                modeName: mode === DEFAULT_MODE ? '当前管道' : `${mode} ${OPERATING_MODE_NAMES[mode] || '未命名工况'}`,
                directions,
                originalGroups
            };
        });
};

export const getLineTitle = line => `${line.fromName} — ${line.toName}`;

export const getDirectionText = (line, direction) => getDirectionLabel(line, direction);

export const getDeviceName = (context, id) => {
    return context.conditionOptions.find(item => item.value === id)?.label || `已失效设备（${String(id).slice(-6)}）`;
};

export const getConditionText = (context, condition) => {
    const names = (condition.deviceIds || []).map(id => getDeviceName(context, id));
    if (!names.length) return '未选择设备';
    return `${names.join('、')} ${getEffectiveActivationMode(condition) === 'ALL_ON' ? '全部开启' : '任一开启'}`;
};

export const getStoredLineConfig = (data, lineId) => {
    return cloneDeep(data?.customizeContent?.pipelineFlowRules?.lines?.[lineId] || null);
};

export const createModeDrafts = (context, line) => {
    const stored = getStoredLineConfig(context.data, line.id);
    return buildLineModes(context, line).map(modeInfo => {
        const storedMode = stored?.modes?.[modeInfo.mode];
        const rawGroups = storedMode?.source === 'MANUAL' ? storedMode.ruleGroups || [] : [];
        return {
            ...modeInfo,
            source: storedMode?.source === 'MANUAL' ? 'MANUAL' : 'ORIGINAL',
            // 流向是工况级单一槽：MANUAL / ORIGINAL 同字段，空串表示沿用静态分析方向
            directionOverride: ['F', 'T'].includes(storedMode?.directionOverride) ? storedMode.directionOverride : '',
            ruleGroups: storedMode?.source === 'MANUAL' ? normalizeRuleGroups(rawGroups) : []
        };
    });
};

export const validateModeDrafts = (modeDrafts, conditionOptions) => {
    const validDeviceIds = new Set(conditionOptions.map(item => item.value));
    for (const mode of modeDrafts) {
        if (mode.source !== 'MANUAL') continue;
        if (!mode.ruleGroups.length) return `${mode.modeName}：请至少添加一个规则组`;
        if (mode.ruleGroups.length > 10) return `${mode.modeName}：规则组不能超过 10 个`;
        // 流向是工况级设置（directionOverride 为空表示沿用静态分析方向），规则组不再承载方向
        if (mode.directionOverride && !['F', 'T'].includes(mode.directionOverride)) {
            return `${mode.modeName}：流动方向取值无效`;
        }
        for (let groupIndex = 0; groupIndex < mode.ruleGroups.length; groupIndex += 1) {
            const group = mode.ruleGroups[groupIndex];
            if (!group.conditions?.length) return `${mode.modeName}：规则组 ${groupIndex + 1} 请至少添加一个条件`;
            if (group.conditions.length > 10) return `${mode.modeName}：单个规则组条件不能超过 10 个`;
            const fingerprints = new Set();
            for (let conditionIndex = 0; conditionIndex < group.conditions.length; conditionIndex += 1) {
                const condition = group.conditions[conditionIndex];
                if (!condition.deviceIds?.length) {
                    return `${mode.modeName}：规则组 ${groupIndex + 1} 的条件 ${conditionIndex + 1} 未选择设备`;
                }
                if (condition.deviceIds.some(id => !validDeviceIds.has(id))) {
                    return `${mode.modeName}：规则组 ${groupIndex + 1} 引用了已失效设备`;
                }
                const activationMode = getEffectiveActivationMode(condition);
                if (!['ANY_ON', 'ALL_ON'].includes(activationMode)) {
                    return `${mode.modeName}：规则组 ${groupIndex + 1} 的条件 ${conditionIndex + 1} 未选择流动条件`;
                }
                const fingerprint = `${activationMode}:${[...condition.deviceIds].sort().join(',')}`;
                if (fingerprints.has(fingerprint)) return `${mode.modeName}：规则组 ${groupIndex + 1} 存在重复条件`;
                fingerprints.add(fingerprint);
            }
        }
    }
    return '';
};

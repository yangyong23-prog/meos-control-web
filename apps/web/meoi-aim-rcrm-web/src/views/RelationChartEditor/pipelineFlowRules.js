import { cloneDeep } from 'yushu-js-utils';
import { isEqual } from 'lodash';

const CONFIG_VERSION = 1;

const normalizeRuleGroups = ruleGroups => {
    return cloneDeep(ruleGroups || []).map(group => ({
        ...group,
        conditions: (group.conditions || []).map(condition => ({
            ...condition,
            activationMode: condition.deviceIds?.length === 1 ? 'ALL_ON' : condition.activationMode
        }))
    }));
};

export const createEmptyPipelineFlowRules = () => ({
    version: CONFIG_VERSION,
    lines: {}
});

const parseStoredValue = value => {
    let parsed = value;
    // 兼容后台将自定义字段序列化一次或重复序列化后返回的历史数据。
    for (let index = 0; index < 3 && typeof parsed === 'string'; index += 1) {
        const text = parsed.trim();
        if (!text) return null;
        try {
            parsed = JSON.parse(text);
        } catch (error) {
            console.warn('[PipelineFlowRules] 后台管道流动配置解析失败', error);
            return null;
        }
    }
    return parsed;
};

const mergePipelineFlowRuleConfigs = rawConfigs => {
    const merged = createEmptyPipelineFlowRules();

    (rawConfigs || []).forEach(rawConfig => {
        const config = normalizePipelineFlowRules(rawConfig);
        Object.entries(config.lines || {}).forEach(([lineId, linePatch]) => {
            if (!linePatch || typeof linePatch !== 'object' || Array.isArray(linePatch)) return;
            const currentLine = merged.lines[lineId] || {};
            const currentModes =
                currentLine.modes && typeof currentLine.modes === 'object' && !Array.isArray(currentLine.modes)
                    ? currentLine.modes
                    : {};
            const patchModes =
                linePatch.modes && typeof linePatch.modes === 'object' && !Array.isArray(linePatch.modes)
                    ? linePatch.modes
                    : {};
            const nextModes = { ...cloneDeep(currentModes) };

            Object.entries(patchModes).forEach(([mode, modePatch]) => {
                if (modePatch == null) delete nextModes[mode];
                else nextModes[mode] = cloneDeep(modePatch);
            });

            if (Object.keys(nextModes).length) {
                merged.lines[lineId] = {
                    ...cloneDeep(currentLine),
                    ...cloneDeep(linePatch),
                    modes: nextModes
                };
            } else {
                delete merged.lines[lineId];
            }
        });
    });

    return merged;
};

export const normalizePipelineFlowRules = rawValue => {
    let parsed = parseStoredValue(rawValue);

    // 后台自定义字段会以 [{ type, code, data }] 返回；历史数据也可能
    // 单独包裹在 data/value 或再次 JSON 序列化。逐层解包，直到得到配置本体。
    for (let index = 0; index < 3; index += 1) {
        if (Array.isArray(parsed)) {
            const storedFields = parsed.filter(item => item?.code === 'pipelineFlowRules');
            if (!storedFields.length) return createEmptyPipelineFlowRules();
            return mergePipelineFlowRuleConfigs(storedFields.map(item => item.data ?? item.value));
        }
        if (parsed && typeof parsed === 'object' && !parsed.lines) {
            let wrappedValue;
            if (Object.prototype.hasOwnProperty.call(parsed, 'data')) wrappedValue = parsed.data;
            else if (Object.prototype.hasOwnProperty.call(parsed, 'value')) wrappedValue = parsed.value;
            if (wrappedValue !== undefined) {
                parsed = parseStoredValue(wrappedValue);
                continue;
            }
        }
        break;
    }

    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
        return createEmptyPipelineFlowRules();
    }

    const parsedLines = parseStoredValue(parsed.lines);
    const lines = parsedLines && typeof parsedLines === 'object' && !Array.isArray(parsedLines) ? parsedLines : {};
    return {
        ...cloneDeep(parsed),
        version: CONFIG_VERSION,
        lines: cloneDeep(lines)
    };
};

export const hydratePipelineFlowRules = graphData => {
    if (!graphData || typeof graphData !== 'object') return graphData;
    if (!graphData.customizeContent) graphData.customizeContent = {};
    graphData.customizeContent.pipelineFlowRules = normalizePipelineFlowRules(
        graphData.customizeContent.pipelineFlowRules
    );
    return graphData;
};

// 规则组只承载条件：流向已提升为工况级 directionOverride，序列化时统一剔除组上的 direction。
const stripRuleGroupDirection = ruleGroups =>
    (ruleGroups || []).map(group => {
        const normalized = { ...group };
        delete normalized.direction;
        return normalized;
    });

/**
 * 把编辑草稿与已存配置归一成同一形态，供序列化与“是否有变更”的比较复用：
 * 流向统一落在工况级 directionOverride 上，规则组只保留条件。
 */
const buildNormalizedMode = mode => {
    const directionOverride = ['F', 'T'].includes(mode?.directionOverride) ? mode.directionOverride : '';
    if (mode?.source === 'MANUAL') {
        return {
            source: 'MANUAL',
            directionOverride,
            ruleGroups: stripRuleGroupDirection(normalizeRuleGroups(mode.ruleGroups))
        };
    }
    if (directionOverride) {
        return {
            source: 'ORIGINAL',
            directionOverride
        };
    }
    return null;
};

const serializeModeDraft = buildNormalizedMode;

const normalizeStoredMode = buildNormalizedMode;

/**
 * 仅生成当前管道中实际发生变化的工况。
 * 后台按 lineId + mode 合并；工况值为 null 表示删除该工况的自定义配置。
 */
export const createPipelineFlowRulePatch = (rawConfig, lineId, modeDrafts) => {
    const current = normalizePipelineFlowRules(rawConfig);
    const lineKey = String(lineId);
    const storedModes = current.lines[lineKey]?.modes || {};
    const changedModes = {};

    (modeDrafts || []).forEach(mode => {
        const modeKey = String(mode.mode);
        const storedMode = normalizeStoredMode(storedModes[modeKey]);
        const nextMode = serializeModeDraft(mode);
        if (!isEqual(storedMode, nextMode)) changedModes[modeKey] = nextMode;
    });

    return {
        version: CONFIG_VERSION,
        lines: Object.keys(changedModes).length
            ? {
                  [lineKey]: {
                      modes: changedModes
                  }
              }
            : {}
    };
};

/**
 * 将当前编辑草稿合并到后台配置。
 * ORIGINAL 且无流向覆盖的工况会显式删除对应自定义配置，
 * 确保"恢复"不会把自动解析出的原始条件反向保存。
 */
export const mergePipelineFlowRuleDrafts = (rawConfig, lineId, modeDrafts) => {
    const next = normalizePipelineFlowRules(rawConfig);
    const lineKey = String(lineId);
    const currentLine = cloneDeep(next.lines[lineKey] || {});
    const modes =
        currentLine.modes && typeof currentLine.modes === 'object' && !Array.isArray(currentLine.modes)
            ? currentLine.modes
            : {};

    (modeDrafts || []).forEach(mode => {
        const modeKey = String(mode.mode);
        const nextMode = serializeModeDraft(mode);
        if (nextMode) modes[modeKey] = nextMode;
        else delete modes[modeKey];
    });

    if (Object.keys(modes).length) {
        next.lines[lineKey] = { ...currentLine, modes };
    } else {
        delete next.lines[lineKey];
    }
    return next;
};

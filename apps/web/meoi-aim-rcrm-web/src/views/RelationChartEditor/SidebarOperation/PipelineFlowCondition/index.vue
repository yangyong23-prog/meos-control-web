<template>
    <div class="pipeline-flow-condition">
        <Teleport v-if="operatingModeOptions.length > 1" to=".relation-chart-editor-content-center">
            <div class="pipeline-operating-mode-filter">
                <m-select
                    :key="operatingModeSelectKey"
                    v-model="selectedOperatingMode"
                    :options="operatingModeOptions"
                    value-key="value"
                    label-key="label"
                    :size="240"
                    :menu-size="240"
                    @change="handleOperatingModeChange"
                />
            </div>
        </Teleport>

        <Teleport to="body">
            <div
                v-if="deviceHoverTooltip.visible"
                class="pipeline-flow-device-hover-tooltip"
                :style="{
                    left: `${deviceHoverTooltip.left}px`,
                    top: `${deviceHoverTooltip.top}px`
                }"
            >
                {{ deviceHoverTooltip.label }}
            </div>
        </Teleport>

        <div class="page-header">
            <button class="back-button" type="button" aria-label="返回细节调整" @click="requestBack">←</button>
            <div class="page-title">配置管道流动条件</div>
        </div>

        <m-scrollbar ref="scrollbarRef" class="page-scrollbar">
            <div class="page-content">
                <section class="locator-section">
                    <div class="section-title">选择管道</div>
                    <div v-if="configuredLineCount" class="configured-statistic">
                        <span>已自定义配置</span>
                        <button
                            type="button"
                            class="configured-count"
                            :class="{ active: showConfiguredOnly }"
                            :aria-pressed="showConfiguredOnly"
                            :title="showConfiguredOnly ? '恢复显示全部管道' : '仅显示已自定义配置的管道'"
                            @click="toggleConfiguredOnly"
                        >
                            {{ configuredLineCount }}
                        </button>
                        <span>条管道</span>
                    </div>

                    <div class="field-label">设备 1</div>
                    <m-select
                        v-model="selectedEndpointIds[0]"
                        :options="endpointOptions"
                        value-key="value"
                        label-key="label"
                        :size="300"
                        :menu-size="300"
                        :clearable="true"
                        searchable
                        placeholder="请选择第一个设备"
                        @change="handleEndpointChange"
                        @clear="handleEndpointChange"
                    />

                    <div class="field-label second-field">设备 2</div>
                    <m-select
                        v-model="selectedEndpointIds[1]"
                        :options="endpointOptions"
                        value-key="value"
                        label-key="label"
                        :size="300"
                        :menu-size="300"
                        :clearable="true"
                        searchable
                        placeholder="请选择第二个设备"
                        @change="handleEndpointChange"
                        @clear="handleEndpointChange"
                    />

                    <div v-if="locatorMessage" class="locator-result" :class="{ error: locatorError }">
                        {{ locatorMessage }}
                        <button
                            v-if="selectedEndpointIds.filter(Boolean).length || selectedLine"
                            type="button"
                            class="locator-clear-button notranslate"
                            translate="no"
                            aria-label="清空已选设备"
                            @click="clearLocator"
                        >
                            清空
                        </button>
                    </div>

                    <template v-if="candidateLines.length > 1">
                        <div class="field-label">匹配到多条管道({{ candidateLines.length }}条)</div>
                        <m-select
                            v-model="selectedLineId"
                            :options="candidateLineOptions"
                            value-key="value"
                            label-key="label"
                            :size="300"
                            :menu-size="300"
                            placeholder="请选择需要配置的管道"
                            @change="handleCandidateLineChange"
                        />
                    </template>
                </section>

                <template v-if="selectedLine">
                    <div class="divider"></div>
                    <div class="flow-condition-title">管道流动条件</div>
                    <section class="mode-section">
                        <article
                            v-for="mode in modeDrafts"
                            :key="mode.mode"
                            class="mode-card"
                            :class="{ 'no-operating-mode': mode.mode === DEFAULT_MODE }"
                        >
                            <div v-if="mode.mode !== DEFAULT_MODE" class="operating-mode-title">
                                {{ mode.modeName }}
                            </div>

                            <div :class="{ 'no-mode-flow-box': mode.mode === DEFAULT_MODE }">
                                <div class="mode-direction-row">
                                    <span class="mode-direction-text">{{ getModeDirectionLabel(mode) }}</span>
                                    <!-- 流向是工况级设置，与“是否存在规则组”无关：常驻显示 -->
                                    <button type="button" class="direction-switch" @click="handleDirectionSwitch(mode)">
                                        {{ getDirectionActionLabel(mode) }}
                                    </button>
                                </div>

                                <template v-if="mode.source === 'ORIGINAL'">
                                    <template v-for="(group, groupIndex) in mode.originalGroups" :key="group.id">
                                        <div v-if="groupIndex" class="or-connector"><span>或</span></div>
                                        <div class="flow-rule-panel">
                                            <div class="flow-rule-panel-title">
                                                {{ getFlowRuleTitle(groupIndex, mode.originalGroups.length) }}
                                            </div>
                                            <div class="flow-rule-panel-body">
                                                <div v-if="hasMultipleModeDirections(mode)" class="rule-direction-tip">
                                                    流动方向：{{ getDirectionText(selectedLine, group.direction) }}
                                                </div>
                                                <div v-if="group.unconditional" class="unresolved-condition">
                                                    无需额外设备条件即可流动
                                                </div>
                                                <template v-else-if="group.conditions.length">
                                                    <div
                                                        v-for="(condition, conditionIndex) in group.conditions"
                                                        :key="conditionIndex"
                                                    >
                                                        <div v-if="conditionIndex" class="and-connector">
                                                            <span>且</span>
                                                        </div>
                                                        <div class="readonly-condition">
                                                            <div class="condition-device-list">
                                                                <template
                                                                    v-for="(
                                                                        deviceId, deviceIndex
                                                                    ) in condition.deviceIds"
                                                                    :key="deviceId"
                                                                >
                                                                    <span
                                                                        class="condition-device-tag"
                                                                        @mouseenter="
                                                                            handleConditionDeviceHover(deviceId, true)
                                                                        "
                                                                        @mouseleave="
                                                                            handleConditionDeviceHover(deviceId, false)
                                                                        "
                                                                    >
                                                                        {{ getDeviceName(chartContext, deviceId) }}
                                                                    </span>
                                                                    <span
                                                                        v-if="
                                                                            deviceIndex < condition.deviceIds.length - 1
                                                                        "
                                                                        class="device-separator"
                                                                        >{{
                                                                            getEffectiveActivationMode(condition) ===
                                                                            'ALL_ON'
                                                                                ? '+'
                                                                                : '/'
                                                                        }}</span
                                                                    >
                                                                </template>
                                                            </div>
                                                            <div class="condition-result">
                                                                <span class="condition-scope">
                                                                    {{
                                                                        getEffectiveActivationMode(condition) ===
                                                                        'ALL_ON'
                                                                            ? '全部'
                                                                            : '任一'
                                                                    }}
                                                                </span>
                                                                <span class="condition-state">开启</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </template>
                                                <div v-else class="unresolved-condition">
                                                    {{
                                                        group.reason ||
                                                        '暂未识别到流动规则，需手动添加规则否则无流动效果'
                                                    }}
                                                </div>
                                            </div>
                                        </div>
                                    </template>
                                    <div class="mode-actions">
                                        <m-button type="link" size="small" @click="replaceOriginalConditions(mode)"
                                            >删除原条件并新增</m-button
                                        >
                                    </div>
                                </template>

                                <template v-else>
                                    <div v-if="!mode.ruleGroups.length" class="empty-rules">
                                        原条件已删除，请添加流动规则
                                    </div>

                                    <template v-for="(group, groupIndex) in mode.ruleGroups" :key="group.id">
                                        <div v-if="groupIndex" class="or-connector"><span>或</span></div>
                                        <div class="flow-rule-panel editable-flow-rule-panel">
                                            <div class="flow-rule-panel-title">
                                                <span>{{ getFlowRuleTitle(groupIndex, mode.ruleGroups.length) }}</span>
                                                <m-button
                                                    type="icon"
                                                    size="small"
                                                    icon="IconMeriActionDelete"
                                                    :icon-size="16"
                                                    class="delete-icon-button"
                                                    title="删除规则组"
                                                    aria-label="删除规则组"
                                                    @click="removeRuleGroup(mode, groupIndex)"
                                                />
                                            </div>
                                            <div class="flow-rule-panel-body">
                                                <template
                                                    v-for="(condition, conditionIndex) in group.conditions"
                                                    :key="condition.id"
                                                >
                                                    <div v-if="conditionIndex" class="and-connector">
                                                        <span>且</span>
                                                    </div>
                                                    <div class="condition-card">
                                                        <div class="condition-card-header">
                                                            <span>规则 {{ conditionIndex + 1 }}</span>
                                                            <m-button
                                                                type="icon"
                                                                size="small"
                                                                icon="IconMeriActionDelete"
                                                                :icon-size="16"
                                                                class="delete-icon-button"
                                                                title="删除规则"
                                                                aria-label="删除规则"
                                                                @click="removeCondition(group, conditionIndex)"
                                                            />
                                                        </div>
                                                        <div class="field-label">
                                                            选择设备（开始选择后，在图上点击）
                                                        </div>
                                                        <GraphDevicePicker
                                                            :model-value="condition.deviceIds"
                                                            :options="conditionOptions"
                                                            :active="activeConditionId === condition.id"
                                                            @toggle="toggleConditionPicking(condition)"
                                                            @remove="removeConditionDevice(condition, $event)"
                                                            @hover="handleConditionDeviceHover"
                                                        />
                                                        <div class="field-label condition-mode-label">流动条件</div>
                                                        <m-select
                                                            v-model="condition.activationMode"
                                                            :options="FLOW_CONDITION_OPTIONS"
                                                            value-key="value"
                                                            label-key="label"
                                                            :size="236"
                                                            :menu-size="236"
                                                            :disabled="condition.deviceIds.length === 1"
                                                            @change="markDirty"
                                                        />
                                                    </div>
                                                </template>

                                                <m-button
                                                    type="link"
                                                    size="small"
                                                    class="add-condition-button"
                                                    :disabled="group.conditions.length >= 10"
                                                    @click="addCondition(group)"
                                                    >+ 添加规则</m-button
                                                >
                                            </div>
                                        </div>
                                    </template>

                                    <m-button
                                        type="link"
                                        size="small"
                                        class="add-rule-button"
                                        :disabled="mode.ruleGroups.length >= 10"
                                        @click="addRuleGroup(mode)"
                                        >+ 添加规则组</m-button
                                    >
                                    <div class="restore-action">
                                        <m-button type="link" size="small" @click="restoreOriginalConditions(mode)"
                                            >恢复原流动条件</m-button
                                        >
                                    </div>
                                </template>
                            </div>
                        </article>
                    </section>
                </template>

                <div v-else class="empty-state">
                    <div class="empty-state-title">请选择管道</div>
                    <div>可直接点击图中管道，也可通过两个设备定位</div>
                </div>
            </div>
        </m-scrollbar>

        <div class="page-footer">
            <m-button type="default" size="medium" @click="cancelCurrentChanges">取消</m-button>
            <m-button
                type="primary"
                size="medium"
                :loading="saving"
                :disabled="!selectedLine || !dirty"
                @click="saveFlowRules"
                >确定</m-button
            >
        </div>
    </div>
</template>

<script setup>
import { computed, inject, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { MMessageBox, $Message } from 'meri-plus';
import { editSystemGraph } from '@/api/RelationChartEditor';
import { chartApplicationKey, chartOriginDataKey, editorKey, graphIdKey } from '@/utils/injectionKey';
import { createPipelineFlowRulePatch, mergePipelineFlowRuleDrafts } from '../../pipelineFlowRules';
import GraphDevicePicker from './GraphDevicePicker.vue';
import useLineFlow from './useLineFlow_PipelineFlow';
import {
    DEFAULT_MODE,
    FLOW_CONDITION_OPTIONS,
    OPERATING_MODE_NAMES,
    buildChartContext,
    createEmptyCondition,
    createEmptyRuleGroup,
    createModeDrafts,
    findDirectLines,
    getDeviceName,
    getDirectionText,
    getEffectiveActivationMode,
    getLineOperatingModes,
    getLineTitle,
    validateModeDrafts
} from './utils';

const emit = defineEmits(['back']);
const graphId = inject(graphIdKey);
const chartOriginData = inject(chartOriginDataKey);
const chartApplication = inject(chartApplicationKey);
const editor = inject(editorKey);

const lineFlowParser = useLineFlow(
    { show: false, curSystemId: '' },
    {
        chart: ref(null),
        idMapInfoCodes: ref({}),
        useFlowAnimation: ref(true),
        openingThreshold: ref(10),
        enableCustomFlowRules: false,
        // 编辑场景仅做静态条件展示，不消费真实 IOT 实时值
        getIotData: () => null
    }
);

watch(
    () => chartOriginData.value,
    data => {
        lineFlowParser.prepareLineFlow(data);
    },
    { immediate: true }
);

const scrollbarRef = ref(null);
const selectedEndpointIds = ref([]);
const candidateLines = ref([]);
const selectedLine = ref(null);
const selectedLineId = ref('');
const modeDrafts = ref([]);
const locatorMessage = ref('');
const locatorError = ref(false);
const dirty = ref(false);
const saving = ref(false);
const activeCondition = ref(null);
const showConfiguredOnly = ref(false);
const ALL_OPERATING_MODES = 'ALL';
const selectedOperatingMode = ref(ALL_OPERATING_MODES);
const appliedOperatingMode = ref(ALL_OPERATING_MODES);
// 工况选择器的重建计数：回滚工况时用它强制 m-select 重新读取 v-model（见 handleOperatingModeChange）
const operatingModeSelectKey = ref(0);
let syncingEndpointHelpers = false;
const visibilityManagedModels = new Set();
const deviceHoverTooltip = ref({ visible: false, label: '', left: 0, top: 0 });
let endpointSelectionRestoreTimer = null;

const hideDeviceHoverTooltip = () => {
    deviceHoverTooltip.value = { ...deviceHoverTooltip.value, visible: false };
};

const handleChartClick = e => {
    if (activeCondition.value) return;
    const model = e.targetModel;
    if (!model) return;
    if (model.getModelType?.() === 'line') {
        handleDirectLineModelClick(model);
        return;
    }
    handleEndpointModelClick(model);
};

const removeLegacyDeviceHoverOverlay = () => {
    const stage = chartApplication.value?.getStage?.();
    stage?.find?.('.pipeline-flow-device-hover-overlay')?.forEach?.(layer => layer.destroy?.());
    stage?.batchDraw?.();
};

const chartContext = computed(() => buildChartContext(chartOriginData.value, lineFlowParser));
const endpointOptions = computed(() => chartContext.value.endpointOptions);
const conditionOptions = computed(() => chartContext.value.conditionOptions);
const activeConditionId = computed(() => activeCondition.value?.id || '');
const availableOperatingModes = computed(() => {
    return [...new Set(chartContext.value.lines.flatMap(getLineOperatingModes))].sort((left, right) =>
        left.localeCompare(right, 'zh-CN', { numeric: true })
    );
});
const operatingModeOptions = computed(() => [
    {
        id: ALL_OPERATING_MODES,
        value: ALL_OPERATING_MODES,
        name: '工况筛选：全部',
        label: '工况筛选：全部'
    },
    ...availableOperatingModes.value.map(mode => {
        const modeName = OPERATING_MODE_NAMES[mode];
        const label = `工况筛选：${mode}${modeName ? ` ${modeName}` : ''}`;
        return { id: mode, value: mode, name: label, label };
    })
]);
const configuredLineIds = computed(() => {
    const lines = chartOriginData.value?.customizeContent?.pipelineFlowRules?.lines || {};
    const currentLineIds = new Set(chartContext.value.lines.map(line => String(line.id)));
    return new Set(
        Object.entries(lines)
            .filter(([lineId, config]) => {
                return (
                    currentLineIds.has(String(lineId)) &&
                    (Object.values(config?.modes || {}).some(mode => mode?.source === 'MANUAL') ||
                        Object.values(config?.modes || {}).some(mode => Boolean(mode?.directionOverride)))
                );
            })
            .map(([lineId]) => lineId)
    );
});
const configuredLineCount = computed(() => configuredLineIds.value.size);
// 同一设备对之间可能有多条并行管道（如公共主干、打包/锚点设备的多个支管），
// label 相同时靠切换选择与左侧联动区分，不再追加内部 id 后缀，
// 避免出现“…· 001710”这类对用户无意义的编号。
const candidateLineOptions = computed(() =>
    candidateLines.value.map(line => ({
        id: line.id,
        value: line.id,
        name: getLineTitle(line),
        label: getLineTitle(line)
    }))
);
// 流向是“工况级”设置：统一由 mode.directionOverride 承载（空串 = 未覆盖，用静态分析方向）。
// 规则组只承载条件、不再各自保存方向，“规则组删光导致方向丢失”的问题从结构上消失。
const getModeDirection = mode => {
    if (mode.directionOverride) return mode.directionOverride;
    return mode.originalGroups[0]?.direction || mode.directions[0] || 'F';
};

// 静态分析给出的原始方向集合（仅用于原条件态的多方向提示）。
const getModeDirections = mode => {
    if (mode.directionOverride) return [mode.directionOverride];
    return [...new Set((mode.originalGroups || []).map(group => group.direction).filter(Boolean))];
};

const hasMultipleModeDirections = mode => getModeDirections(mode).length > 1;

const getModeDirectionLabel = mode => {
    // 流向已是工况级单值：只有原条件态才可能“多个方向”（沿用静态分析的分组方向）
    if (mode.source === 'ORIGINAL' && hasMultipleModeDirections(mode)) return '多个流动方向（见各流动规则）';
    return selectedLine.value ? getDirectionText(selectedLine.value, getModeDirection(mode)) : '';
};

const getFlowRuleTitle = (index, total) => `流动规则${total > 1 ? index + 1 : ''}`;

// 是否展示“恢复”：本次会话切换过（快照可回滚），或已保存过流向覆盖。
const hasRestorableDirection = mode => {
    if (!mode) return false;
    if (mode.directionSnapshot) return true;
    return Boolean(mode.directionOverride);
};

const getDirectionActionLabel = mode => (hasRestorableDirection(mode) ? '恢复' : '切换流向');

const handleDirectionSwitch = mode => {
    if (hasRestorableDirection(mode)) {
        if (mode.directionSnapshot) {
            // 回滚到本次切换前的流向
            mode.directionOverride = mode.directionSnapshot.directionOverride;
            mode.directionSnapshot = null;
        } else {
            // 已保存过流向覆盖时，“恢复”表示回到静态分析给出的原始流向。
            mode.directionOverride = '';
        }
        markDirty();
        return;
    }

    // 记下切换前的流向，供“恢复”回滚；流向与规则组无关，因此规则组增删不影响该快照。
    mode.directionSnapshot = { directionOverride: mode.directionOverride };
    mode.directionOverride = getModeDirection(mode) === 'T' ? 'F' : 'T';
    markDirty();
};

const markDirty = () => {
    dirty.value = true;
};

const traverseChartModels = callback => {
    chartApplication.value?.traverseModels(callback);
};

const setModelState = (model, stateName, enabled) => {
    if (!model?.setState) return;
    model.setState(stateName, enabled);
};

const getModelObjectIds = model => {
    const data = model?.getModelData?.() || {};
    const ids = [data.id, data.dataObjectId, data.dataObject?.id];
    (data.dataObject?.items || []).forEach(item => ids.push(item?.id));
    (data.dataObjectAll || []).forEach(item => {
        ids.push(item?.id, item?.objFrom, item?.objTo);
    });
    return [...new Set(ids.filter(Boolean).map(String))];
};

const toIdentityIdSet = values => [...new Set(values.filter(Boolean).map(String))];

/**
 * 图元身份：渲染模型（model.getModelData()）与业务管道线在图上共用同一套图元 ID。
 * 必须"同一命名空间"内比较，不能拿一方的 id 去比另一方的 dataObjectId ——
 * 两套 ID 的数值区间可能重叠，会把不同管道误判成同一条（例如 1 号机与 5 号泵的线互相串）。
 */
const getLineModelIdentityIds = line => {
    if (!line) return [];
    return toIdentityIdSet([line.id, line.lineId, line.originLineId, line.relationId, line.data?.id]);
};

/**
 * 业务关系身份：一条业务管道可能被拆成多段渲染、或多段合并渲染同一条业务关系，
 * 需要按业务关系 ID 把多个图元归为同一条管道。
 */
const getLineBusinessIdentityIds = line => {
    if (!line) return [];
    const ids = [line.dataObjectId, line.dataObject?.id];
    (line.dataObjectAll || []).forEach(item => {
        ids.push(item?.id, item?.lineId, item?.relationId, item?.dataObject?.id);
    });
    return toIdentityIdSet(ids);
};

const hasIdentityIntersection = (leftIds, rightIds) => leftIds.some(id => rightIds.includes(id));

// 判定两个对象是否指向同一条管道：优先按图元身份精确匹配，再退化到业务关系身份。
const isSameLineIdentity = (left, right) => {
    if (!left || !right) return false;
    if (hasIdentityIntersection(getLineModelIdentityIds(left), getLineModelIdentityIds(right))) return true;
    return hasIdentityIntersection(getLineBusinessIdentityIds(left), getLineBusinessIdentityIds(right));
};

const getLinePath = line => {
    const path = line?.locationPath || line?.path;
    if (!Array.isArray(path)) return [];
    return path
        .map(point => ({ x: Number(point?.x), y: Number(point?.y) }))
        .filter(point => Number.isFinite(point.x) && Number.isFinite(point.y));
};

const getLinePathKey = line => {
    const path = getLinePath(line);
    if (!path.length) return '';
    return path.map(point => `${Number(point?.x).toFixed(2)},${Number(point?.y).toFixed(2)}`).join('|');
};

const getPointToSegmentDistance = (point, start, end) => {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    if (!dx && !dy) return Math.hypot(point.x - start.x, point.y - start.y);
    const ratio = Math.max(0, Math.min(1, ((point.x - start.x) * dx + (point.y - start.y) * dy) / (dx * dx + dy * dy)));
    return Math.hypot(point.x - (start.x + ratio * dx), point.y - (start.y + ratio * dy));
};

const getPointToPathDistance = (point, path) => {
    if (!point || path.length < 2) return Infinity;
    let distance = Infinity;
    for (let index = 1; index < path.length; index += 1) {
        distance = Math.min(distance, getPointToSegmentDistance(point, path[index - 1], path[index]));
    }
    return distance;
};

const isPathContained = (containerPath, targetPath, tolerance = 1.5) => {
    if (containerPath.length < 2 || targetPath.length < 2) return false;
    for (let index = 1; index < targetPath.length; index += 1) {
        const start = targetPath[index - 1];
        const end = targetPath[index];
        const midpoint = { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 };
        if ([start, midpoint, end].some(point => getPointToPathDistance(point, containerPath) > tolerance)) {
            return false;
        }
    }
    return true;
};

const getLineEndpointKey = line => {
    // 与 findDirectLines 同口径：优先业务对象 id（锚点/打包已归一），hostId 仅兜底
    const from =
        line?.fromObjectId ||
        line?.fromHostId ||
        line?.from?.hostId ||
        line?.dataObjectAll?.[0]?.objFrom ||
        line?.dataObject?.objFrom;
    const to =
        line?.toObjectId ||
        line?.toHostId ||
        line?.to?.hostId ||
        line?.dataObjectAll?.[0]?.objTo ||
        line?.dataObject?.objTo;
    if (!from || !to) return '';
    return [String(from), String(to)].sort().join('::');
};

const resolveLineModels = (line, lineModels) => {
    if (!line) return [];
    const byIdentity = lineModels.filter(model => isSameLineIdentity(line, model.getModelData?.()));
    if (byIdentity.length) return byIdentity;

    const pathKey = getLinePathKey(line);
    if (pathKey) {
        const byPath = lineModels.filter(model => getLinePathKey(model.getModelData?.()) === pathKey);
        if (byPath.length) return byPath;

        // 旧版关系图会把一条业务管道拆成多个渲染线段，或把重合线段合并后再渲染。
        // 只在 ID 和完整路径都无法匹配时按路径包含关系兜底。
        const targetPath = getLinePath(line);
        const byContainedPath = lineModels.filter(model => {
            const modelPath = getLinePath(model.getModelData?.());
            return isPathContained(targetPath, modelPath) || isPathContained(modelPath, targetPath);
        });
        if (byContainedPath.length) return byContainedPath;
    }

    // 旧数据可能在渲染前重建管线 ID；仅当端点组合唯一时才使用拓扑兜底，
    // 避免同端点的多条并行管线被一起选中。
    const endpointKey = getLineEndpointKey(line);
    if (!endpointKey) return [];
    const byEndpoint = lineModels.filter(model => getLineEndpointKey(model.getModelData?.()) === endpointKey);
    return byEndpoint.length === 1 ? byEndpoint : [];
};

const refreshLineLayers = () => {
    const viewController = chartApplication.value?.viewController;
    if (!viewController) return;
    const layers = new Set();
    const lineModels = chartApplication.value?.findModels?.(model => model?.getModelType?.() === 'line') || [];
    lineModels.forEach(model => {
        const layer = viewController.m2v?.get?.(model)?.group?.getLayer?.();
        if (layer) layers.add(layer);
    });
    // relation-chart 默认缓存静态管线图层。本页需要实时显示选中与已配置状态，
    // 因此只在本页临时解除对应图层缓存，退出时再恢复。
    layers.forEach(layer => {
        layer.clearCache?.();
        layer.batchDraw?.();
    });
};

const restoreStaticLineLayerCache = () => {
    refreshLineLayers();
    chartApplication.value?.viewController?.graphView?.cacheStaticLayer?.();
};

const clearDeviceHover = () => {
    try {
        hideDeviceHoverTooltip();
        traverseChartModels(model => {
            if (model?.getModelType?.() === 'line') return;
            setModelState(model, 'pipelineFlowConditionHover', false);
        });
    } catch (error) {
        console.warn('[PipelineFlowCondition] 清除设备悬停状态失败', error);
    }
};

const modelMatchesDevice = (model, deviceId) => {
    const option = conditionOptions.value.find(item => item.value === deviceId);
    if (!option) return false;
    const modelObjectIds = getModelObjectIds(model);
    return modelObjectIds.some(id => id === option.value || id === option.objectId || id === option.hostId);
};

const syncActiveConditionNodeStates = () => {
    const deviceIds = new Set(activeCondition.value?.deviceIds || []);
    try {
        traverseChartModels(model => {
            if (model?.getModelType?.() === 'line') return;
            const selected = [...deviceIds].some(deviceId => modelMatchesDevice(model, deviceId));
            setModelState(model, 'pipelineFlowConditionSelected', selected);
        });
    } catch (error) {
        console.warn('[PipelineFlowCondition] 同步条件设备选中状态失败', error);
    }
};

const stopConditionPicking = () => {
    activeCondition.value = null;
    clearDeviceHover();
    syncActiveConditionNodeStates();
    editor?.clearSelected?.();
    syncLocatorEndpointNodeStates();
    syncEndpointSelectionHelpers();
};

const applyConfiguredLineMarkers = () => {
    try {
        const lineModels = chartApplication.value?.findModels?.(model => model?.getModelType?.() === 'line') || [];
        const configuredModels = getConfiguredLineModels(lineModels);
        lineModels.forEach(model => setModelState(model, 'pipelineFlowConfigured', configuredModels.has(model)));
        syncPipelineFlowVisibility(lineModels, configuredModels);
    } catch (error) {
        console.warn('[PipelineFlowCondition] 已配置管道标记失败', error);
    }
};

const getConfiguredLineModels = lineModels => {
    const configuredModels = new Set();
    chartContext.value.lines
        .filter(line => configuredLineIds.value.has(String(line.id)))
        .forEach(line => resolveLineModels(line, lineModels).forEach(model => configuredModels.add(model)));
    return configuredModels;
};

const setChartModelVisible = (model, visible) => {
    // relation-chart 暂无公开的单模型显隐 API；只在本页内访问模型对应的 Konva Group，
    // 不修改模型或关系图数据，退出页面时统一恢复，控制影响范围。
    const view = chartApplication.value?.viewController?.m2v?.get?.(model);
    view?.group?.visible?.(visible);
    view?.group?.getLayer?.()?.batchDraw?.();
    if (view?.group) visibilityManagedModels.add(model);
};

const isLineVisibleForOperatingMode = (line, mode = appliedOperatingMode.value) => {
    if (mode === ALL_OPERATING_MODES) return true;
    const modes = getLineOperatingModes(line);
    return !modes.length || modes.includes(mode);
};

const getVisibleBusinessLines = () => {
    return chartContext.value.lines.filter(line => {
        const modeVisible = isLineVisibleForOperatingMode(line);
        const configuredVisible = !showConfiguredOnly.value || configuredLineIds.value.has(String(line.id));
        return modeVisible && configuredVisible;
    });
};

const getPassByIdentifierSet = lines => {
    const passByOptionMap = new Map(conditionOptions.value.map(option => [String(option.value), option]));
    const identifiers = new Set();
    lines.forEach(line => {
        (line.passBys || []).forEach(passById => {
            const option = passByOptionMap.get(String(passById));
            if (!option) return;
            [option.value, option.objectId, option.hostId].filter(Boolean).forEach(id => identifiers.add(String(id)));
        });
    });
    return identifiers;
};

const syncPipelineFlowVisibility = (lineModels, configuredModels) => {
    const models =
        lineModels || chartApplication.value?.findModels?.(model => model?.getModelType?.() === 'line') || [];
    const visibleLines = getVisibleBusinessLines();
    const hasActiveFilter = appliedOperatingMode.value !== ALL_OPERATING_MODES || showConfiguredOnly.value;
    if (!hasActiveFilter) {
        models.forEach(model => setChartModelVisible(model, true));
    } else {
        const visibleLineModels = new Set();
        visibleLines.forEach(line => resolveLineModels(line, models).forEach(model => visibleLineModels.add(model)));
        models.forEach(model => setChartModelVisible(model, visibleLineModels.has(model)));
    }

    // 阀门、传感器等管线附件随所属管道显隐。同一附件被多条管道引用时，
    // 只要还存在一条可见管道就保留，避免共用附件被误隐藏。
    const allPassByIds = getPassByIdentifierSet(chartContext.value.lines);
    const visiblePassByIds = getPassByIdentifierSet(visibleLines);
    traverseChartModels(model => {
        if (model?.getModelType?.() === 'line') return;
        const modelIds = getModelObjectIds(model);
        if (!modelIds.some(id => allPassByIds.has(id))) return;
        setChartModelVisible(
            model,
            modelIds.some(id => visiblePassByIds.has(id))
        );
    });

    // 保留参数是为了与标记刷新的调用形式一致，显隐始终以业务管道为准。
    void configuredModels;
};

const toggleConfiguredOnly = () => {
    showConfiguredOnly.value = !showConfiguredOnly.value;
    syncPipelineFlowVisibility();
};

// 返回该图元模型命中的【已定位端点】id，未命中返回空串。
const resolveSelectedEndpointIdFromModel = model => {
    if (!model || model.getModelType?.() === 'line') return '';
    const modelIds = getModelObjectIds(model);
    return (
        selectedEndpointIds.value.filter(Boolean).find(endpointId => {
            const option = endpointOptions.value.find(item => item.value === endpointId);
            if (!option) return false;
            const endpointIds = [option.value, option.hostId, option.objectId].filter(Boolean).map(String);
            return endpointIds.some(id => modelIds.includes(id));
        }) || ''
    );
};

const modelMatchesLocatorEndpoint = model => Boolean(resolveSelectedEndpointIdFromModel(model));

const syncLocatorEndpointNodeStates = () => {
    traverseChartModels(model => {
        if (model?.getModelType?.() === 'line') return;
        setModelState(model, 'pipelineFlowEndpointSelected', modelMatchesLocatorEndpoint(model));
    });
};

const syncEndpointSelectionHelpers = () => {
    const helperManager = editor?.getHelperManager?.();
    if (!helperManager) return;
    // 规则设备选择期间不再使用编辑器原生选中框表达定位端点。
    // 原生 helper 会同时把设备留在编辑器的已选集合中，再点设备时第一次点击
    // 会被解释为“取消原选中”，无法立即进入条件。此时仅保留
    // pipelineFlowEndpointSelected 状态高亮，视觉不变但点击可直接用于规则选择。
    if (activeCondition.value) {
        helperManager.clearSelectedHelpers?.();
        return;
    }
    const nodeModels = chartApplication.value?.findModels?.(model => model?.getModelType?.() !== 'line') || [];
    const endpointModels = selectedEndpointIds.value
        .filter(Boolean)
        .slice(0, 2)
        .map(endpointId => {
            const option = endpointOptions.value.find(item => item.value === endpointId);
            const ids = [option?.hostId, option?.value, option?.objectId].filter(Boolean).map(String);
            // 优先匹配画布宿主节点，避免聚合设备的子对象让两个选框落到同一端点。
            const hostModel = nodeModels.find(
                model => option?.hostId && String(model.getModelData?.()?.id) === String(option.hostId)
            );
            return hostModel || nodeModels.find(model => ids.some(id => getModelObjectIds(model).includes(id)));
        })
        .filter((model, index, models) => model && models.indexOf(model) === index);
    syncingEndpointHelpers = true;
    try {
        helperManager.clearSelectedHelpers?.();
        endpointModels.slice(0, 2).forEach(model => {
            // 每个端点单独创建原生选框，确保两个设备各自都有边框而不是一个合并大框。
            helperManager._createModelSelectedHelper?.([model], false);
            // 常驻选框只用于表达状态，点击穿透到关系图，便于再次点击取消选中。
            const helper = helperManager.selectedHelpers?.[helperManager.selectedHelpers.length - 1];
            const helperDom = helper?.helperView?.getDom?.();
            if (helperDom?.style) helperDom.style.pointerEvents = 'none';
        });
    } finally {
        syncingEndpointHelpers = false;
    }
};

const restorePersistentEndpointSelection = () => {
    if (endpointSelectionRestoreTimer) clearTimeout(endpointSelectionRestoreTimer);
    endpointSelectionRestoreTimer = setTimeout(() => {
        endpointSelectionRestoreTimer = null;
        if (!selectedEndpointIds.value.some(Boolean)) return;
        syncLocatorEndpointNodeStates();
        syncEndpointSelectionHelpers();
    }, 0);
};

const highlightPipeline = line => {
    try {
        refreshLineLayers();
        const lineModels = chartApplication.value?.findModels?.(model => model?.getModelType?.() === 'line') || [];
        const directModel = line?.id ? chartApplication.value?.findById?.(line.id) : null;
        if (directModel && !lineModels.includes(directModel)) lineModels.push(directModel);
        const resolvedModels = resolveLineModels(line, lineModels);
        if (!resolvedModels.length && directModel) resolvedModels.push(directModel);
        const locatedModels = new Set(resolvedModels);
        traverseChartModels(model => {
            if (model?.getModelType?.() === 'line') {
                setModelState(model, 'pipelineFlowLocated', locatedModels.has(model));
            }
        });
        syncLocatorEndpointNodeStates();
        syncEndpointSelectionHelpers();
    } catch (error) {
        console.warn('[PipelineFlowCondition] 管道与端点高亮失败', error);
    }
};

const setSelectedLine = line => {
    stopConditionPicking();
    selectedLine.value = line || null;
    selectedLineId.value = line?.id || '';
    // 设备两端（面板下拉 + 图上端点选框）始终跟随“当前生效的线”。
    // 必须放在这里统一收敛：切换管道可能在“放弃修改”弹框点确定之后才真正生效，
    // 若由各调用点自己同步，异步生效的那条路径就会被漏掉。
    // 注意：只在确实落到某条线上时同步；清空路径（setSelectedLine(null)）要保留用户已选端点，
    // 例如“只选到一个设备”的中间态。
    if (line) selectedEndpointIds.value = getEndpointIdsFromLine(line);
    modeDrafts.value = line ? createModeDrafts(chartContext.value, line) : [];
    dirty.value = false;
    highlightPipeline(line);
    scrollbarRef.value?.update?.();
};

const confirmDiscard = (callback, onCancel) => {
    if (!dirty.value) {
        callback();
        return;
    }
    MMessageBox({
        title: '当前管道配置尚未保存，是否放弃修改？',
        message: '',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        confirmButtonClass: 'message-box-confirm-button',
        beforeClose: (action, data, done) => {
            if (action === 'confirm') callback();
            else onCancel?.();
            done();
        }
    });
};

// 工况切换后，候选管道与提示必须按“新工况”重算，而不是只在旧候选里做减法：
// 旧工况下管道被筛掉时候选为空（提示“两个设备之间没有直连管道”），切回“全部”后管道重新可见，
// 若只做减法就永远补不回来，提示会一直停在旧工况的结论上。
// 判定口径与 updateLocatedLines 完全一致：只看工况可见性，不看“只看已配置”。
const refreshLocatedLinesByMode = () => {
    const endpoints = selectedEndpointIds.value.filter(Boolean);
    // 端点未凑齐 / 两端相同属于中间态，提示由 updateLocatedLines 维护，这里不动
    if (endpoints.length < 2 || endpoints[0] === endpoints[1]) return;

    const matches = findDirectLines(chartContext.value, endpoints[0], endpoints[1]).filter(line =>
        isLineVisibleForOperatingMode(line)
    );
    candidateLines.value = matches;

    if (!matches.length) {
        locatorError.value = true;
        locatorMessage.value = '两个设备之间没有直连管道';
        return;
    }

    locatorError.value = false;
    locatorMessage.value = matches.length === 1 ? '已定位到 1 条直连管道' : '';
    const currentMatch = matches.find(line => line.id === selectedLine.value?.id);
    if (currentMatch) {
        selectedLineId.value = currentMatch.id;
        highlightPipeline(currentMatch);
        return;
    }
    // 已有生效的线、或有未保存修改时，不在换工况的过程中擅自换线，只刷新候选与提示
    if (selectedLine.value || dirty.value) return;
    // 此前没有生效的线，现在有了可用的直连管道 → 直接落线，语义同“选完两个设备”
    chooseCandidateLine(matches[0], true);
};

const applyOperatingMode = mode => {
    const nextMode = availableOperatingModes.value.includes(mode) ? mode : ALL_OPERATING_MODES;
    appliedOperatingMode.value = nextMode;
    selectedOperatingMode.value = nextMode;

    if (selectedLine.value && !isLineVisibleForOperatingMode(selectedLine.value, nextMode)) {
        // 当前生效的线被新工况隐藏 → 定位依据失效，连同端点一起清空
        clearLocatorImmediately();
    } else {
        refreshLocatedLinesByMode();
        if (candidateLines.value.length <= 1) {
            selectedLineId.value = candidateLines.value[0]?.id || selectedLine.value?.id || '';
        }
    }

    syncPipelineFlowVisibility();
    if (selectedLine.value) highlightPipeline(selectedLine.value);
};

const handleOperatingModeChange = value => {
    const nextMode = typeof value === 'string' ? value : value?.value || selectedOperatingMode.value;
    const willHideCurrentLine = selectedLine.value && !isLineVisibleForOperatingMode(selectedLine.value, nextMode);
    if (!willHideCurrentLine) {
        applyOperatingMode(nextMode);
        return;
    }
    // 未保存且当前管道将被隐藏时，先恢复选择器显示；确认放弃后再切换图纸。
    // m-select 的“显示值”来自它内部的选中项：用户点击时它先把内部选中项改成新工况，
    // 再写 v-model、最后才抛 change；而它只在该 watch(modelValue) 里按新值回写内部选中项，
    // 且带 isEqual(newVal, 内部选中项) 的提前 return。
    // 因此把 v-model 改回旧工况时——同一次点击内取值是“旧→新→旧”，净值没变——
    // 那个守卫直接 return，组件内部仍停在新工况：选择器显示新工况、画布却仍按旧工况筛选。
    // 所以这里不能只改值，必须用独立计数强制重建选择器，让它按校正后的值重新读取 v-model。
    const restoreOperatingModeSelect = () => {
        // 目标工况已生效（点确定后）则保留新工况
        if (appliedOperatingMode.value === nextMode) return;
        selectedOperatingMode.value = appliedOperatingMode.value;
        operatingModeSelectKey.value += 1;
        // 画布显隐一并按“已生效工况”校正，确保选择器 / 画布 / 面板三者一致
        syncPipelineFlowVisibility();
        if (selectedLine.value) highlightPipeline(selectedLine.value);
    };
    restoreOperatingModeSelect();
    confirmDiscard(() => applyOperatingMode(nextMode), restoreOperatingModeSelect);
};
// force = true 表示上游已完成“放弃修改”的确认（端点变更入口），直接落线，避免二次弹框。
const chooseCandidateLine = (line, force = false) => {
    if (!line || line.id === selectedLine.value?.id) return;
    if (force) {
        setSelectedLine(line);
        return;
    }
    // 取消时把上面两个设备还原到当前线的两端，避免出现“线没换、设备却变了”
    confirmDiscard(() => setSelectedLine(line), restoreEndpointSelection);
};

// 点击管道后，按“被点击那条线的两端设备（图上可见宿主身份）”反推该设备对之间的全部业务管道。
// 与“选两个设备定位”共用 findDirectLines，口径一致：
//   · 锚点管件、打包 item 都已归一到宿主 → 同一打包节点下不同空间的连线会一并列出；
//   · 反方向的线（A→B 与 B→A）也会一并列出。
// 注意：不再按“点击位置命中的线”扩候选 —— 空间上重叠但端点对不同的管道无法再通过点击切换，
// 这类切换请用右侧两个设备下拉定位（这是本次改动有意接受的取舍）。
const resolveEndpointPairCandidates = model => {
    const modelData = model?.getModelData?.() || {};
    const resolveIdentity = chartContext.value.resolveEndpointIdentity || (rawId => String(rawId || ''));
    const identityMatches = chartContext.value.lines.filter(line => isSameLineIdentity(modelData, line));
    // 命中多条时（重合渲染、业务身份 id 被复用），按“是不是我点的那条”依次收敛：
    //   ① 图元 id 命中（模型数据自带的管线 id）—— 最精确，就是被点击的那条；
    //   ② 优先两端归一后不同的（跳过两端挂在同一图上设备的线）；
    //   ③ 兜底取第一条。
    const clicked =
        identityMatches.find(line =>
            hasIdentityIntersection(getLineModelIdentityIds(modelData), getLineModelIdentityIds(line))
        ) ||
        identityMatches.find(line => line.fromObjectId && line.toObjectId && line.fromObjectId !== line.toObjectId) ||
        identityMatches[0];

    if (clicked) {
        const from = clicked.fromObjectId || resolveIdentity(clicked.rawFromObjectId);
        const to = clicked.toObjectId || resolveIdentity(clicked.rawToObjectId);
        // 两端归一后相同（或缺失）：这条线的两端挂在同一个图上设备（同打包节点空间之间、
        // 同一设备的两个管件之间），不存在“两端设备”可供反推 → 候选退化为只含它自己，
        // 保持“点它仍可配置”的现状，不弹“暂无可配置的业务数据”。
        if (!from || !to || String(from) === String(to)) return [clicked];
        const siblings = findDirectLines(chartContext.value, from, to).filter(
            line => line.id !== clicked.id && isLineVisibleForOperatingMode(line)
        );
        return [clicked, ...siblings];
    }

    // 兜底：按身份匹配不到业务线（旧图数据在渲染前重建过管线 id）→ 拿模型数据里的裸端点做一次归一
    const relation = modelData.dataObjectAll?.[0] || modelData.dataObject || {};
    const from = resolveIdentity(relation.objFrom);
    const to = resolveIdentity(relation.objTo);
    if (!from || !to || from === to) return [];
    return findDirectLines(chartContext.value, from, to).filter(line => isLineVisibleForOperatingMode(line));
};

const getEndpointIdsFromLine = line => {
    return [
        endpointOptions.value.find(option => option.hostId === line.fromHostId || option.objectId === line.fromObjectId)
            ?.value,
        endpointOptions.value.find(option => option.hostId === line.toHostId || option.objectId === line.toObjectId)
            ?.value
    ].filter(Boolean);
};

const handleDirectLineModelClick = model => {
    if (activeCondition.value) return;
    const matches = resolveEndpointPairCandidates(model);
    if (!matches.length) {
        $Message.error({ title: '该管道暂无可配置的业务数据', showClose: true });
        return;
    }
    // 候选已把“被点击的那条”置首，默认即选中它（尊重点击意图）
    const line = matches[0];
    const applySelection = () => {
        selectedEndpointIds.value = getEndpointIdsFromLine(line);
        candidateLines.value = matches;
        locatorError.value = false;
        locatorMessage.value = matches.length > 1 ? '' : '已选中图中管道';
        setSelectedLine(line);
    };
    if (line.id === selectedLine.value?.id) {
        candidateLines.value = matches;
        locatorMessage.value = matches.length > 1 ? '' : '已选中图中管道';
        highlightPipeline(line);
        return;
    }
    // 取消时同样要回到“当前生效的线”：清掉编辑器原生选中态并重建端点选框，
    // 否则图上会一直框着这次点击到、但并未换成的管道。
    confirmDiscard(applySelection, restoreEndpointSelection);
};

/**
 * 接管“点击已定位端点设备本体”的交互。
 * 已定位端点的常驻选框是 pointerEvents:none 的纯视觉元素，而编辑器会在任意画布点击时
 * 清空 helper、且不向外抛 choose，导致这一次点击既没被业务侧处理、选框也一起消失了。
 * 这里在业务侧补齐：命中已选端点则取消该端，否则把被编辑器清掉的选框恢复回来。
 */
// 定位模式（图中选设备确定管线）下，点击的对象不能作为端点（未直接连接管道等）时：
// 清掉编辑器自身的原生选中态与残留选框，按当前端点重建，并给出明确提示，
// 避免出现“看起来被选中、实际没生效”的错觉。
// 条件配置模式下选择设备不走此处（handleChoose 的条件分支已提前返回），不受该限制。
const rejectUnselectableEndpoint = () => {
    editor?.clearSelected?.();
    syncLocatorEndpointNodeStates();
    syncEndpointSelectionHelpers();
    $Message.Default({ title: '该设备未直接连接管道，不可选择', showClose: true });
};

const handleEndpointModelClick = model => {
    const endpointId = resolveEndpointFromModel(model);
    if (endpointId) {
        // 命中已定位端点则取消该端，命中未定位的可配置设备则追加/替换；
        // 与 hover 选框点击共用 applyEndpointSelection，两条路径规则一致。
        applyEndpointSelection([endpointId]);
        return;
    }
    // 本模式只能选“直接连接管道的设备”作为定位端点，否则提示且不选中
    rejectUnselectableEndpoint();
};

const updateLocatedLines = (options = {}) => {
    const endpoints = selectedEndpointIds.value.filter(Boolean);
    locatorError.value = false;
    syncLocatorEndpointNodeStates();
    syncEndpointSelectionHelpers();
    if (endpoints.length < 2) {
        candidateLines.value = [];
        locatorMessage.value = endpoints.length ? '请再选择一个设备' : '请选择两个设备';
        if (selectedLine.value && !dirty.value) setSelectedLine(null);
        return;
    }
    if (endpoints[0] === endpoints[1]) {
        candidateLines.value = [];
        locatorError.value = true;
        locatorMessage.value = '不能选择两个相同的设备';
        // 与「没有直连管道」保持一致：端点无效时，未修改或已确认放弃修改 → 清掉下方条件面板
        if (!dirty.value || options.forceSelect) setSelectedLine(null);
        return;
    }

    const matches = findDirectLines(chartContext.value, endpoints[0], endpoints[1]).filter(line =>
        isLineVisibleForOperatingMode(line)
    );
    candidateLines.value = matches;
    if (!matches.length) {
        locatorError.value = true;
        locatorMessage.value = '两个设备之间没有直连管道';
        if (!dirty.value || options.forceSelect) {
            // 未修改，或用户已在弹框里确认“放弃修改”：当前管道失去定位依据 → 清掉下方条件面板
            setSelectedLine(null);
        } else {
            // 未经确认（需保留未保存修改）：端点回滚，保持“设备始终与当前线一致”
            restoreEndpointSelection();
        }
        return;
    }

    locatorMessage.value = matches.length === 1 ? '已定位到 1 条直连管道' : '';
    const currentMatch = matches.find(line => line.id === selectedLine.value?.id);
    if (currentMatch) {
        if (options.forceSelect) {
            // 已确认放弃修改：重设当前线，清掉未保存的草稿
            setSelectedLine(currentMatch);
        } else {
            selectedLineId.value = currentMatch.id;
            highlightPipeline(currentMatch);
        }
        return;
    }
    chooseCandidateLine(matches[0], options.forceSelect === true);
};

// 把上面的两个设备选择器还原到“当前生效的线”的两端（弹框取消时使用），
// 同时同步画布上的设备选框，避免出现“线没换、设备却变了”的不一致。
const restoreEndpointSelection = () => {
    selectedEndpointIds.value = selectedLine.value ? getEndpointIdsFromLine(selectedLine.value) : [];
    // 放弃换线时，编辑器因“点击管道”产生的原生选中态也要一并清掉：
    // 它只反映“点到了哪条”，不代表已生效的当前管道，留着会让图上一直框着那条没换成的线。
    // 生效路径无需处理，setSelectedLine 内部经 stopConditionPicking 已清过。
    editor?.clearSelected?.();
    syncLocatorEndpointNodeStates();
    syncEndpointSelectionHelpers();
};

// 端点变更的统一入口（设备下拉框、点击图上设备本体共用）：
// 只选到一个设备属于换线中间态（不会放弃当前修改），直接放行；
// 凑齐两个端点才可能发生换线，此时才弹“放弃修改”确认，取消则把选择器还原到当前线的两端。
const applyEndpointChange = endpointIdList => {
    const next = endpointIdList || [];
    const run = forceSelect => {
        stopConditionPicking();
        selectedEndpointIds.value = next;
        updateLocatedLines({ forceSelect });
        // 兜底：已确认放弃修改，但定位流程没有落到任何线上（例如两个端点选成了同一个设备）
        // → 当前管道不再有定位依据，清掉下方条件面板。
        if (forceSelect && dirty.value) setSelectedLine(null);
    };
    const readyCount = next.filter(Boolean).length;
    if (!dirty.value) {
        run(false);
        return;
    }
    if (readyCount < 2) {
        // 删除到不足两个端点：当前管道已失去定位依据，需确认是否放弃未保存的修改；
        // 取消则把两个设备还原成删除前的状态。
        confirmDiscard(() => {
            stopConditionPicking();
            selectedEndpointIds.value = next;
            candidateLines.value = [];
            locatorError.value = false;
            locatorMessage.value = readyCount ? '请再选择一个设备' : '请选择两个设备';
            setSelectedLine(null);
        }, restoreEndpointSelection);
        return;
    }
    // 已确认放弃修改，后续重新定位不再二次弹框
    confirmDiscard(() => run(true), restoreEndpointSelection);
};

const handleEndpointChange = () => {
    // m-select 的清除按钮只抛 clear 事件（不抛 change），且会把 v-model 置为空数组 []，
    // 这里归一化为空值，否则 filter(Boolean) 会把 [] 当成有效端点，导致状态判断错位。
    applyEndpointChange(selectedEndpointIds.value.map(item => (Array.isArray(item) && !item.length ? '' : item)));
};

const handleCandidateLineChange = () => {
    const line = candidateLines.value.find(item => item.id === selectedLineId.value);
    if (!line) return;
    const previousLineId = selectedLine.value?.id || '';
    // 生效（含二次确认后点“确定”）时，设备两端与图上端点选框统一由 setSelectedLine 同步；
    // 这里只处理“未生效”：m-select 是先抛 change、后更新 v-model，在 change 回调里直接回滚
    // 会与当前值相同（等于没改），随后又被组件的 v-model 更新覆盖成新线，因此延后一拍再还原。
    chooseCandidateLine(line);
    if (selectedLine.value?.id === line.id) return;
    nextTick(() => {
        // 期间用户若又切了别的管道，则不覆盖其选择
        if (selectedLineId.value !== line.id) return;
        selectedLineId.value = previousLineId;
    });
};

const clearLocatorImmediately = () => {
    selectedEndpointIds.value = [];
    candidateLines.value = [];
    locatorMessage.value = '';
    locatorError.value = false;
    setSelectedLine(null);
};

const clearLocator = () => confirmDiscard(clearLocatorImmediately);

const resolveEndpointFromModel = model => {
    if (model?.getModelType?.() === 'line') return '';
    const data = model?.getModelData?.();
    if (!data) return '';
    const byHost = endpointOptions.value.find(option => option.hostId === data.id || option.value === data.id);
    if (byHost) return byHost.value;
    return endpointOptions.value.find(option => option.objectId === data.dataObjectId)?.value || '';
};

const resolveConditionDeviceFromModel = model => {
    if (model?.getModelType?.() === 'line') return '';
    const modelObjectIds = getModelObjectIds(model);
    return (
        conditionOptions.value.find(option => {
            return modelObjectIds.some(
                id => id === option.value || id === option.objectId || (option.hostId && id === option.hostId)
            );
        })?.value || ''
    );
};

// 统一的端点选择规则：切换单个端点、追加第二个、或在已满两个时替换为当前这一个。
// hover 选框点击（handleChoose）与“点击设备本体”共用，避免两条路径出现不同规则。
const applyEndpointSelection = endpointIdList => {
    const resolved = [...new Set((endpointIdList || []).filter(Boolean).map(String))];
    if (!resolved.length) return;
    let next;
    if (resolved.length >= 2) {
        next = resolved.slice(-2);
    } else {
        const id = resolved[0];
        const current = selectedEndpointIds.value.filter(Boolean);
        if (current.includes(id)) next = current.filter(item => item !== id);
        else if (current.length < 2) next = [...current, id];
        else next = [id];
    }
    applyEndpointChange(next);
};

const handleChoose = chartModels => {
    if (syncingEndpointHelpers) return;
    if (activeCondition.value) {
        const resolvedDevices = [...new Set((chartModels || []).map(resolveConditionDeviceFromModel).filter(Boolean))];
        if (!resolvedDevices.length) return;
        const nextDeviceIds = [...new Set([...(activeCondition.value.deviceIds || []), ...resolvedDevices])];
        activeCondition.value.deviceIds = nextDeviceIds;
        activeCondition.value.activationMode = getEffectiveActivationMode(activeCondition.value);
        markDirty();
        syncActiveConditionNodeStates();
        syncEndpointSelectionHelpers();
        return;
    }
    // 定位模式：只接受“直接连接管道的设备”作为端点；
    // 点击到不能作为端点的对象（未直接连接管道等）时，给出提示并保持不选中。
    const nodeModels = (chartModels || []).filter(model => model?.getModelType?.() !== 'line');
    const resolved = nodeModels.map(resolveEndpointFromModel).filter(Boolean);
    if (nodeModels.length && !resolved.length) {
        rejectUnselectableEndpoint();
        return;
    }
    applyEndpointSelection(resolved);
};

const toggleConditionPicking = condition => {
    if (activeCondition.value?.id === condition.id) {
        stopConditionPicking();
        return;
    }
    activeCondition.value = condition;
    clearDeviceHover();
    editor?.clearSelected?.();
    syncLocatorEndpointNodeStates();
    syncEndpointSelectionHelpers();
    syncActiveConditionNodeStates();
};

const removeConditionDevice = (condition, deviceId) => {
    condition.deviceIds = condition.deviceIds.filter(id => id !== deviceId);
    condition.activationMode = getEffectiveActivationMode(condition);
    markDirty();
    if (activeCondition.value?.id === condition.id) syncActiveConditionNodeStates();
    clearDeviceHover();
};

const getDeviceIconViewportAnchor = view => {
    if (!view?.group) return null;
    // EquipmentView 将实际设备图标绘制在独立的 Konva.Image 中。
    // 只使用该节点可避免设备名称、状态文字和选中框将锚点中心拉偏。
    const iconNode = view._konvaImage || view.group;
    const stage = iconNode.getStage?.();
    const stageContent = stage?.content || stage?.container?.();
    const contentRect = stageContent?.getBoundingClientRect?.();
    const stageWidth = stage?.width?.();
    const stageHeight = stage?.height?.();
    if (!contentRect || !stageWidth || !stageHeight) return null;

    // 不传 relativeTo 时，Konva 返回已经包含 Stage 平移和缩放的画布像素坐标。
    // 再按画布 DOM 的实际显示尺寸换算为 viewport 坐标，避免兄弟 Layer 换算误差。
    const iconBounds = iconNode.getClientRect({
        skipShadow: true,
        skipStroke: true
    });
    const cssScaleX = contentRect.width / stageWidth;
    const cssScaleY = contentRect.height / stageHeight;
    return {
        left: contentRect.left + (iconBounds.x + iconBounds.width / 2) * cssScaleX,
        // top 表示气泡箭头尖端；预留 6px，使箭头尖端与图标之间保持间距。
        top: contentRect.top + iconBounds.y * cssScaleY - 6
    };
};

const handleConditionDeviceHover = (deviceId, isHovered) => {
    try {
        hideDeviceHoverTooltip();
        const matchedModels = [];
        traverseChartModels(model => {
            if (model?.getModelType?.() === 'line') return;
            const matched = isHovered && modelMatchesDevice(model, deviceId);
            setModelState(model, 'pipelineFlowConditionHover', matched);
            if (matched) matchedModels.push(model);
        });
        if (!isHovered) return;

        const option = conditionOptions.value.find(item => item.value === deviceId);
        const matchedViews = matchedModels
            .map(model => chartApplication.value?.viewController?.m2v?.get?.(model))
            .filter(view => view?.group?.visible?.() !== false && view?.group?.getLayer?.());
        // 同一业务设备可能同时匹配到宿主组和实际设备图元，优先使用有图标的视图。
        const targetView = matchedViews.find(view => view._konvaImage) || matchedViews[0];
        const group = targetView?.group;
        const sourceLayer = group?.getLayer?.();
        if (!group || !sourceLayer || !option?.label) return;

        const anchor = getDeviceIconViewportAnchor(targetView);
        if (!anchor) return;
        deviceHoverTooltip.value = {
            visible: true,
            label: option.label,
            left: anchor.left,
            top: anchor.top
        };
    } catch (error) {
        console.warn('[PipelineFlowCondition] 设备标签联动失败', error);
    }
};

const replaceOriginalConditions = mode => {
    const title =
        mode.mode === DEFAULT_MODE ? '确定删除原流动条件吗？' : `确定删除【${mode.modeName}】的原流动条件吗？`;
    MMessageBox({
        type: 'danger',
        title,
        message: '删除后需新增完整规则组；保存前可恢复原条件。',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        confirmButtonClass: 'message-box-confirm-button',
        beforeClose: (action, data, done) => {
            if (action === 'confirm') {
                mode.source = 'MANUAL';
                mode.ruleGroups = [createEmptyRuleGroup()];
                // 流向是工况级设置，删除原条件不影响用户已选的流向
                mode.directionSnapshot = null;
                markDirty();
                scrollbarRef.value?.update?.();
            }
            done();
        }
    });
};

const restoreOriginalConditions = mode => {
    const title = mode.mode === DEFAULT_MODE ? '恢复原流动条件？' : `恢复【${mode.modeName}】的原流动条件？`;
    MMessageBox({
        title,
        message: '当前新增的规则组将被清除。',
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        confirmButtonClass: 'message-box-confirm-button',
        beforeClose: (action, data, done) => {
            if (action === 'confirm') {
                mode.source = 'ORIGINAL';
                mode.ruleGroups = [];
                // 流向是工况级设置，与“条件来源”无关：恢复原流动条件只清除新增的规则组，
                // 保留用户已选的流向（与“删除原条件并新增”保持对称）。
                mode.directionSnapshot = null;
                markDirty();
            }
            done();
        }
    });
};

const addRuleGroup = mode => {
    if (mode.ruleGroups.length >= 10) return;
    // 流向是工况级设置，与规则组增删无关：新组只承载条件。
    mode.ruleGroups.push(createEmptyRuleGroup());
    markDirty();
    scrollbarRef.value?.update?.();
};

const removeRuleGroup = (mode, index) => {
    if (mode.ruleGroups[index]?.conditions?.some(condition => condition.id === activeConditionId.value)) {
        stopConditionPicking();
    }
    mode.ruleGroups.splice(index, 1);
    markDirty();
};

const addCondition = group => {
    if (group.conditions.length >= 10) return;
    group.conditions.push(createEmptyCondition());
    markDirty();
    scrollbarRef.value?.update?.();
};

const removeCondition = (group, index) => {
    if (group.conditions[index]?.id === activeConditionId.value) stopConditionPicking();
    group.conditions.splice(index, 1);
    markDirty();
};

const saveFlowRules = async () => {
    if (!selectedLine.value || saving.value) return;
    const errorText = validateModeDrafts(modeDrafts.value, conditionOptions.value);
    if (errorText) {
        $Message.error({ title: errorText, showClose: true });
        return;
    }

    const rawConfig = chartOriginData.value?.customizeContent?.pipelineFlowRules;
    const patchConfig = createPipelineFlowRulePatch(rawConfig, selectedLine.value.id, modeDrafts.value);
    const nextConfig = mergePipelineFlowRuleDrafts(rawConfig, selectedLine.value.id, modeDrafts.value);
    if (!Object.keys(patchConfig.lines).length) {
        modeDrafts.value.forEach(mode => {
            mode.directionSnapshot = null;
        });
        dirty.value = false;
        $Message.success({ title: '当前配置无变更', showClose: true });
        return;
    }
    saving.value = true;
    try {
        const response = await editSystemGraph(graphId.value, [
            {
                type: 3,
                code: 'pipelineFlowRules',
                data: patchConfig
            }
        ]);
        if (response?.result && response.result !== 'success') throw new Error(response.message || '保存失败');
        chartOriginData.value.customizeContent.pipelineFlowRules = nextConfig;
        modeDrafts.value.forEach(mode => {
            mode.directionSnapshot = null;
        });
        dirty.value = false;
        applyConfiguredLineMarkers();
        stopConditionPicking();
        $Message.success({ title: '管道流动条件已保存', showClose: true });
    } catch (error) {
        $Message.error({ title: error?.message || '保存失败，请重试', showClose: true });
    } finally {
        saving.value = false;
    }
};

const closePage = () => {
    clearPipelineFlowChartStates();
    emit('back');
};

const handleChartAfterRender = () => {
    refreshLineLayers();
    applyConfiguredLineMarkers();
    if (selectedLine.value) highlightPipeline(selectedLine.value);
};

// 定位模式（图中选设备确定管线）下 hover 到“不能作为端点的对象”（未直接连接管道等）时，
// 不呈现编辑器的 hover 反馈：辅助框和鼠标手型来自同一个 HoverHelper DOM，
// 清掉 hover 即可一并消除。条件配置模式下选择设备不受此限制。
const handleChartHover = model => {
    if (activeCondition.value) return;
    if (!model || model.getModelType?.() === 'line') return;
    if (resolveEndpointFromModel(model)) return;
    editor?.clearHover?.();
};

const requestBack = () => confirmDiscard(closePage);

const cancelCurrentChanges = () => {
    if (!selectedLine.value) return;
    setSelectedLine(selectedLine.value);
};

const clearPipelineFlowChartStates = () => {
    try {
        visibilityManagedModels.forEach(model => {
            const view = chartApplication.value?.viewController?.m2v?.get?.(model);
            view?.group?.visible?.(true);
            view?.group?.getLayer?.()?.batchDraw?.();
        });
        visibilityManagedModels.clear();
        traverseChartModels(model => {
            if (model?.getModelType?.() === 'line') {
                setChartModelVisible(model, true);
                model.setState('pipelineFlowLocated', false);
                model.setState('pipelineFlowConfigured', false);
                return;
            }
            model.setState('pipelineFlowConditionSelected', false);
            model.setState('pipelineFlowConditionHover', false);
            model.setState('pipelineFlowEndpointSelected', false);
        });
        refreshLineLayers();
    } catch (error) {
        console.warn('[PipelineFlowCondition] 清除关系图交互状态失败', error);
    }
};

watch(
    () => chartOriginData.value?.customizeContent?.pipelineFlowRules,
    () => {
        if (!configuredLineCount.value) showConfiguredOnly.value = false;
        applyConfiguredLineMarkers();
    },
    { deep: true }
);

watch(availableOperatingModes, modes => {
    if (appliedOperatingMode.value !== ALL_OPERATING_MODES && !modes.includes(appliedOperatingMode.value)) {
        applyOperatingMode(ALL_OPERATING_MODES);
    }
});

onMounted(() => {
    removeLegacyDeviceHoverOverlay();
    chartApplication.value?.on?.('afterrender', handleChartAfterRender);
    chartApplication.value?.on?.('click', handleChartClick);
    chartApplication.value?.on?.('hover', handleChartHover);
    refreshLineLayers();
    handleChartAfterRender();
});
onBeforeUnmount(() => {
    if (endpointSelectionRestoreTimer) clearTimeout(endpointSelectionRestoreTimer);
    chartApplication.value?.off?.('afterrender', handleChartAfterRender);
    chartApplication.value?.off?.('click', handleChartClick);
    chartApplication.value?.off?.('hover', handleChartHover);
    clearPipelineFlowChartStates();
    hideDeviceHoverTooltip();
    restoreStaticLineLayerCache();
    editor?.clearSelected?.();
});

defineExpose({ handleChoose, restorePersistentEndpointSelection });
</script>

<style lang="scss" scoped>
.pipeline-flow-condition {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    color: #1b2129;
    font-size: 14px;
    font-weight: 400;
    .page-header {
        position: relative;
        height: 48px;
        min-height: 48px;
        display: flex;
        align-items: center;
        border-bottom: 1px solid #e1e5eb;
        padding: 0 20px;
    }
    .back-button {
        width: 24px;
        height: 24px;
        border: 0;
        padding: 0;
        color: #2e3742;
        background: transparent;
        cursor: pointer;
        font-size: 20px;
        line-height: 24px;
    }
    .page-title {
        margin-left: 8px;
        color: #1b2129;
        font-size: 14px;
        font-weight: 700;
        line-height: 22px;
    }
    .page-scrollbar {
        min-height: 0;
        flex: 1;
    }
    .page-content {
        padding: 16px 20px 24px;
    }
    .section-title {
        color: #2e3742;
        font-size: 14px;
        font-weight: 700;
        line-height: 22px;
    }
    .configured-statistic {
        display: flex;
        align-items: center;
        gap: 4px;
        margin-top: 8px;
        color: #626c78;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
    }
    .configured-count {
        min-width: 24px;
        height: 24px;
        border: 1px solid #8b5cf6;
        border-radius: 12px;
        padding: 0 7px;
        color: #6d45bd;
        background: #ffffff;
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
        &:hover,
        &.active {
            color: #ffffff;
            background: #8b5cf6;
        }
        &:focus-visible {
            outline: 2px solid rgb(139 92 246 / 28%);
            outline-offset: 2px;
        }
    }
    .field-label {
        margin: 12px 0 6px;
        color: #626c78;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
    }
    .second-field {
        margin-top: 10px;
    }
    .locator-result {
        min-height: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 8px;
        color: #626c78;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
        &.error {
            color: #d94b55;
        }
    }
    .locator-clear-button {
        flex: none;
        border: 0;
        padding: 4px 0;
        color: #246fe5;
        background: transparent;
        cursor: pointer;
        font-family: inherit;
        font-size: 14px;
        font-weight: 400;
        line-height: 20px;
        &:hover,
        &:focus-visible {
            color: #0b5bd3;
        }
        &:focus-visible {
            border-radius: 2px;
            outline: 2px solid rgb(36 111 229 / 24%);
            outline-offset: 2px;
        }
    }
    .divider {
        width: 100%;
        height: 1px;
        margin: 16px 0 0;
        background: #e1e5eb;
    }
    .flow-condition-title {
        margin-top: 18px;
        color: #2e3742;
        font-size: 14px;
        font-weight: 700;
        line-height: 22px;
    }
    .mode-section {
        margin-top: 0;
    }
    .mode-card {
        margin-top: 0;
        padding: 20px 0 4px;
        border: 0;
        background: #ffffff;
    }
    .mode-card + .mode-card {
        margin-top: 16px;
        border-top: 1px solid #e1e5eb;
    }
    .mode-card.no-operating-mode {
        margin-top: 14px;
        padding-top: 0;
    }
    .condition-card-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 8px;
        color: #2e3742;
        font-size: 14px;
        font-weight: 700;
        line-height: 22px;
    }
    .operating-mode-title {
        display: flex;
        align-items: center;
        color: #2e3742;
        font-size: 14px;
        font-weight: 700;
        line-height: 24px;
        &::before {
            width: 3px;
            height: 20px;
            flex: none;
            margin-right: 10px;
            border-radius: 1px;
            background: #246fe5;
            content: '';
        }
    }
    .no-mode-flow-box {
        padding: 0;
        border: 0;
    }
    .mode-direction-row {
        min-height: 32px;
        display: flex;
        align-items: center;
        gap: 8px;
        margin: 14px 10px 12px;
        color: #1b2129;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
        :deep(.m-select),
        :deep(.m-select-inner) {
            width: 230px !important;
        }
    }
    .no-mode-flow-box .mode-direction-row {
        margin: 14px 6px 12px;
    }
    .mode-direction-text {
        min-width: 0;
        flex: 1;
        font-size: 14px;
        font-weight: 700;
        line-height: 22px;
        word-break: break-all;
    }
    .direction-switch {
        flex: none;
        border: 0;
        padding: 0;
        color: #246fe5;
        background: transparent;
        cursor: pointer;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
    }
    .flow-rule-panel {
        margin-top: 12px;
        padding: 12px;
        border-radius: 6px;
        background: #f7f9fa;
    }
    .flow-rule-panel-title {
        min-height: 28px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0;
        color: #2e3742;
        background: transparent;
        font-size: 14px;
        font-weight: 700;
        line-height: 20px;
        :deep(.m-button) {
            font-weight: 400;
        }
    }
    .flow-rule-panel-body {
        padding: 8px 0 0;
    }
    .rule-direction-tip {
        margin-bottom: 6px;
        color: #626c78;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
    }
    .readonly-condition,
    .unresolved-condition {
        padding: 9px 10px;
        border: 0;
        border-radius: 6px;
        color: #2e3742;
        background: #e7eaef;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
    }
    .readonly-condition {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
    }
    .condition-device-list {
        min-width: 0;
        display: flex;
        flex: 1;
        flex-wrap: wrap;
        align-items: center;
        gap: 4px;
    }
    .condition-device-tag {
        max-width: 150px;
        overflow: hidden;
        padding: 1px 6px;
        border: 1px solid #9cc8e5;
        border-radius: 4px;
        color: #126293;
        background: transparent;
        text-overflow: ellipsis;
        white-space: nowrap;
        cursor: pointer;
        &:hover {
            border-color: #f08a24;
            color: #bd5f0b;
            background: transparent;
        }
    }
    .device-separator {
        color: #626c78;
        font-size: 14px;
    }
    .condition-result {
        flex: none;
        display: flex;
        align-items: center;
        gap: 3px;
    }
    .condition-scope {
        color: #626c78;
        font-size: 14px;
    }
    .condition-state {
        padding: 1px 5px;
        border-radius: 4px;
        color: #1e8d4d;
        background: #e7f6ed;
        font-weight: 400;
    }
    .unresolved-condition {
        margin-top: 8px;
        border: 1px solid #f1d49d;
        color: #e68600;
        background: #fff8eb;
    }
    .and-connector,
    .or-connector {
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;
        &::before {
            position: absolute;
            top: 0;
            bottom: 0;
            left: 50%;
            width: 1px;
            background: #c4c9cf;
            content: '';
        }
        span {
            position: relative;
            z-index: 1;
            min-width: 26px;
            border-radius: 10px;
            color: #626c78;
            background: #f1f4f6;
            font-size: 14px;
            font-weight: 400;
            line-height: 20px;
            text-align: center;
        }
    }
    .or-connector span {
        color: #246fe5;
        background: #eaf2ff;
    }
    .mode-actions,
    .restore-action {
        display: flex;
        justify-content: flex-end;
        margin-top: 8px;
    }
    .condition-card {
        padding: 12px;
        border: 0;
        border-radius: 6px;
        background: #e7eaef;
        :deep(.graph-device-picker),
        > :deep(.m-select),
        > :deep(.m-select-inner) {
            width: 236px !important;
        }
    }
    .condition-mode-label {
        margin-top: 10px;
    }
    .add-condition-button {
        margin: 8px 0 0 4px;
    }
    .add-rule-button {
        margin: 12px 0 0 6px;
    }
    .delete-icon-button {
        flex: none;
        color: #2e3742;
        :deep(svg) {
            display: block;
        }
        /* stylelint-disable selector-class-pattern */
        :deep(.fill_color) {
            fill: #2e3742;
        }
        &:hover :deep(.fill_color) {
            fill: #d94b55;
        }
        /* stylelint-enable selector-class-pattern */
    }
    .empty-rules,
    .empty-state {
        color: #8b949e;
        font-size: 14px;
        font-weight: 400;
        line-height: 22px;
        text-align: center;
    }
    .empty-rules {
        margin-top: 10px;
        padding: 16px 8px;
        border: 1px dashed #c4c9cf;
        border-radius: 4px;
        background: #f7f9fa;
    }
    .empty-state {
        padding: 56px 16px;
    }
    .empty-state-title {
        margin-bottom: 4px;
        color: #626c78;
        font-size: 14px;
        font-weight: 700;
    }
    .page-footer {
        min-height: 56px;
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 12px;
        border-top: 1px solid #e1e5eb;
        padding: 0 20px;
        background: #ffffff;
    }
}
.pipeline-flow-device-hover-tooltip {
    position: fixed;
    z-index: 2147483000;
    padding: 6px;
    border-radius: 4px;
    color: #ffffff;
    background: rgb(27 33 41 / 92%);
    box-sizing: border-box;
    font-family: 'PingFang SC', 'Microsoft YaHei', Arial, sans-serif;
    font-size: 14px;
    font-style: normal;
    font-weight: 400;
    line-height: 20px;
    pointer-events: none;
    transform: translate(-50%, -100%);
    white-space: nowrap;
    &::after {
        position: absolute;
        top: 100%;
        left: 50%;
        width: 0;
        height: 0;
        border-top: 6px solid rgb(27 33 41 / 92%);
        border-right: 4px solid transparent;
        border-left: 4px solid transparent;
        content: '';
        transform: translateX(-50%);
    }
}
.pipeline-operating-mode-filter {
    position: absolute;
    z-index: 20;
    top: 24px;
    right: 24px;
    width: 240px;
    :deep(.m-select),
    :deep(.m-select-inner) {
        width: 240px !important;
    }
}
</style>

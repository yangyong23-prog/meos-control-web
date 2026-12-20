<template>
    <div
        v-if="isAbnormalRiskEventEnabled() || hasControls"
        ref="controlAberrantBox"
        class="control-aberrant-wrap"
        :class="{ 'control-aberrant-abnormal': curTab === 2 }"
        :style="tabItems.length > 1 ? undefined : { paddingTop: 0 }"
    >
        <div :style="{ marginRight: curTab === 2 ? '16px' : 0 }">
            <m-tabs v-if="hasControls && tabItems.length > 1" v-model="curTab" :size="tabSize" :data="tabItems" type="segment"></m-tabs>
        </div>
        <Controls v-if="hasControls && curTab === 1" />
        <AbnormalList
            v-if="isAbnormalRiskEventEnabled() && curTab === 2"
            :style="`height: calc(100% - ${hasControls ? 56 : 0}px);paddingRight:0;marginTop:${hasControls ? 12 : 0}px`"
            :abnormal-event-list="abnormalEventList"
            :abnormal-event-list-loading="abnormalEventListLoading || templateTypeAllLoading"
            :abnormal-event-list-update-time="abnormalEventListUpdateTime"
            :abnormal-event-list-loaded-time="abnormalEventListLoadedTime"
            :empty="noRelationChartData"
            :show-type="hasControls ? 'subPanel' : 'panel'"
            :class="[privilegeDifferentiation ? 'no-control-aberrant-abnormal' : '']"
        />
    </div>
</template>
<script setup>
import i18n from '@/localization';
import Controls from './controls/index.vue';
import AbnormalList from '@/views/Common/AbnormalListPlus/index.vue';
import { useRoute } from 'vue-router';
import { MBadge } from 'meri-plus';
import { isMeosFrame, isAbnormalRiskEventEnabled } from '@/utils/envUtils';
import { h } from 'vue';

const abnormalEventList = inject('abnormalEventList');
const emits = defineEmits(['hasControlsChange']);
const abnormalEventCount = inject('abnormalEventCount');
const abnormalEventListLoading = inject('abnormalEventListLoading');
const abnormalEventListUpdateTime = inject('abnormalEventListUpdateTime');
const abnormalEventListLoadedTime = inject('abnormalEventListLoadedTime');
const noRelationChartData = inject('noRelationChartData');
const selectedSystemObj = inject('selectedSystemObj');
const templateTypeAllLoading = inject('templateTypeAllLoading');
const route = useRoute();
const privilegeDifferentiation = ref(false);
const curTab = ref(1);
const tabItems = ref([
    {
        id: 1,
        name: i18n.global.t('meos_control_web.operation_control')
    },
    // 禁用异常/风险事件时不展示“异常事件”页签
    ...(isAbnormalRiskEventEnabled() ? [{ id: 2, name: i18n.global.t('meos_control_web.abnormal_event') }] : [])
]);
const controlAberrantBox = ref(null);

const hasControls = ref(false);

const getHasControls = () => {
    // if (!isEdge()) {
    //     return false;
    // }
    // Boolean(baseStore().hasAuth('UaControl_fc')) &&
    return !!selectedSystemObj.value.isControl || selectedSystemObj?.value.imageOrProductName === i18n.global.t('meos_control_web.vacant_hot_pot_system_graph');
};

watchEffect(() => {
    hasControls.value = getHasControls();
    // 上报运行控制有无，供上层在禁用异常/风险事件时判断右侧是否为空壳
    emits('hasControlsChange', hasControls.value);
    // 禁用异常/风险事件：隐藏异常页签，停留运行控制
    if (!isAbnormalRiskEventEnabled()) {
        curTab.value = 1;
        return;
    }
    if (hasControls.value) {
        if (route.name === 'systemStatusGraph') {
            curTab.value = 1;
            privilegeDifferentiation.value = false;
        } else {
            curTab.value = 2;
        }
    } else {
        curTab.value = 2;
        if (route.params.majorCode === 'WS' || route.params.majorCode === 'SE' || route.params.majorCode === 'FF') {
            privilegeDifferentiation.value = true;
        }
    }
});

watch(
    () => abnormalEventCount.value,
    cur => {
        // 异常页签隐藏后不再操作徽标插槽
        if (!tabItems.value[1]) return;
        if (cur && !abnormalEventListLoading?.value) {
            tabItems.value[1].renderSlot = {
                component: h(MBadge, { count: cur, show: true }),
                style: {
                    margin: '-6px 0px 0px 8px',
                    // 仅在 meos-frame 下补齐徽标插槽高度。
                    minHeight: isMeosFrame() ? '16px' : undefined
                }
            };
        } else {
            tabItems.value[1].renderSlot = undefined;
        }
    },
    {
        immediate: true
    }
);
const tabSize = ref('large');

const windowResizeCallBack = () => {
    if (document.documentElement?.clientWidth > 1280) {
        tabSize.value = 'large';
    } else {
        tabSize.value = 'medium';
    }
};

onMounted(() => {
    window.addEventListener('resize', windowResizeCallBack);
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', windowResizeCallBack);
});

provide('controlAberrantBox', controlAberrantBox);
provide('hasControls', hasControls);
</script>
<style lang="less" scoped>
.control-aberrant-wrap {
    padding: 16px;
    background-color: @white;
    border-radius: 8px;
    box-shadow: @box-shadow-bottom;
    overflow: hidden;
    flex: 1;
    height: 0;
    min-height: 0;
    display: flex;
    flex-direction: column;
}
.control-aberrant-abnormal {
    padding-right: 0;
}
.control-aberrant-wrap-abnormal {
    padding: 16px 0 16px 16px;
}
:deep(.m-tabs.m-tabs-segment) {
    width: 100%;
    .m-tabs-item {
        flex: 1;
    }
    .m-tabs-body {
        padding-right: 0 !important;

        .m-tabs-trigger {
            display: none !important;
        }
    }
}
.no-control-aberrant-abnormal {
    margin-top: 0px;
}
</style>

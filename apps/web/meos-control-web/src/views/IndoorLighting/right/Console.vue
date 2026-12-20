<template>
    <div class="indoor-light-console">
        <div class="console-tabs">
            <m-tabs v-if="controlTabs.length > 1" v-model="controlData" :data="controlTabs" type="segment" size="large">
                <template #abnormal>
                    <div class="fcc" style="display: flex; gap: 2px">
                        <span class="m-tabs-name">{{ variable.ABNORMAL_EVENT.name }}</span>
                        <div v-if="total" class="abnormal-total fcc fs12">{{ total > 99 ? '99+' : total }}</div>
                    </div>
                </template>
            </m-tabs>
        </div>
        <div class="console-content" :class="{ 'one-tab': controlTabs.length < 2 }">
            <OperatingControl v-show="controlData === variable.OPERATING_CONTROL.id" :loading="loading" />
            <Abnormal v-if="isAbnormalRiskEventEnabled()" v-show="controlData === variable.ABNORMAL_EVENT.id" @total-amount-change="totalAmountChange" />
        </div>
    </div>
</template>

<script setup>
import OperatingControl from './OperatingControl.vue';
import { GET_MENU_CONFIG } from '@/utils/globalVariables';
import { isAbnormalRiskEventEnabled } from '@/utils/envUtils';
import Abnormal from './abnormal/index.vue';
defineProps({
    loading: {
        type: Boolean,
        default: false
    }
});
const total = ref(0);
const variable = window[GET_MENU_CONFIG]();
const controlData = ref(variable.OPERATING_CONTROL.id);
const controlTabs = ref([
    variable.OPERATING_CONTROL,
    // 禁用异常/风险事件时不展示“异常事件”页签
    ...(isAbnormalRiskEventEnabled() ? [{ ...variable.ABNORMAL_EVENT, slotName: 'abnormal' }] : [])
]);
const totalAmountChange = num => {
    // Emit the total amount change event
    total.value = num;
};
</script>
<style lang="less" scoped>
.indoor-light-console {
    width: 100%;
    height: 100%;
    background-color: var(--gray-0);
    border-radius: 8px;
    padding: 12px 16px;
    padding-right: 0px;
    box-shadow: 0px 8px 10px 0px #1b212908;
    &.hasNotify {
        height: calc(100% - 70px);
    }
    :deep(.m-tabs.m-tabs-segment) {
        width: 100%;
        .m-tabs-item {
            flex: 1;
            &.m-tabs-item--active {
                .m-badge {
                    span {
                        font-weight: 700;
                    }
                }
            }
        }
    }
    .abnormal-total {
        border-radius: 9px;
        height: 18px;
        padding: 0 6px;
        width: fit-content;
        background-color: var(--red-500);
        color: var(--gray-0);
        font-family: Arial;
    }
    .console-content {
        height: calc(100% - 42px);
        padding-top: 12px;
        // 仅剩单个页签时不渲染 m-tabs，内容区高度回填
        &.one-tab {
            height: 100%;
            padding-top: 0;
        }
    }
}
.console-tabs {
    padding-right: 16px;
}
</style>

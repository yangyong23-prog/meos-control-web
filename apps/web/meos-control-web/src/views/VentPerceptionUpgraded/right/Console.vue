<template>
    <!-- meos-frame 宿主下禁用异常/风险事件：列表视图右侧仅有异常事件列表，禁用时整个控制台不渲染 -->
    <div v-if="headerModelView === 'model' || isAbnormalRiskEventEnabled()" class="vent-upgraded-console" :class="{ 'one-tab': controlTabs.length < 2 }">
        <template v-if="headerModelView === 'list'">
            <Abnormal @total-amount-change="totalAmountChange" />
        </template>
        <template v-else>
            <m-tabs v-if="controlTabs.length > 1" v-model="controlData" :data="controlTabs" type="segment" size="large">
                <template #abnormal>
                    <div class="fcc" style="display: flex; gap: 2px">
                        <span class="m-tabs-name">{{ variable.ABNORMAL_EVENT.name }}</span>
                        <div v-if="total" class="abnormal-total fcc fs12">{{ total > 99 ? '99+' : total }}</div>
                    </div>
                </template>
            </m-tabs>
            <div class="console-content">
                <OperatingControl v-show="controlData === variable.OPERATING_CONTROL.id" />
                <!-- meos-frame 宿主下禁用异常/风险事件：过滤异常页签后组件不再实例化 -->
                <Abnormal v-if="isAbnormalRiskEventEnabled()" v-show="controlData === variable.ABNORMAL_EVENT.id" @total-amount-change="totalAmountChange" />
            </div>
        </template>
    </div>
</template>

<script setup>
import OperatingControl from './OperatingControl.vue';
import { GET_MENU_CONFIG } from '@/utils/globalVariables';
import Abnormal from './abnormal/index.vue';
import { headerModelViewKey } from '@/views/VentPerceptionUpgraded/hooks/useBaseHook';
import { isAbnormalRiskEventEnabled } from '@/utils/envUtils';

const headerModelView = inject(headerModelViewKey);
const total = ref(0);
const variable = window[GET_MENU_CONFIG]();
console.log('variable: ', variable);
const controlData = ref(variable.OPERATING_CONTROL.id);
// meos-frame 宿主下禁用异常/风险事件：过滤“异常事件”页签，仅保留运行控制
const controlTabs = computed(() =>
    isAbnormalRiskEventEnabled()
        ? [
              variable.OPERATING_CONTROL,
              {
                  ...variable.ABNORMAL_EVENT,
                  slotName: 'abnormal'
              }
          ]
        : [variable.OPERATING_CONTROL]
);
const totalAmountChange = num => {
    // Emit the total amount change event
    total.value = num;
};
</script>
<style lang="less" scoped>
.vent-upgraded-console {
    width: 100%;
    height: 100%;
    background-color: var(--gray-0);
    border-radius: 8px;
    padding: 12px 0 0 16px;

    box-shadow: 0px 8px 10px 0px #1b212908;
    &.hasNotify {
        height: calc(100% - 60px);
    }
    :deep(.m-tabs.m-tabs-segment) {
        width: calc(100% - 16px);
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
        padding-top: 14px;
    }
    // meos-frame 宿主下仅剩运行控制一个页签时不渲染 m-tabs，内容区高度回填
    &.one-tab {
        padding-top: 0;
        .console-content {
            height: 100%;
            padding-top: 0;
        }
    }
}
</style>

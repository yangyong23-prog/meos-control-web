<template>
    <div class="right-signboard-content">
        <div v-if="tabItems.length > 1" class="tab">
            <m-tabs :key="Math.random()" v-model="curTab" size="large" :data="tabItems" type="segment">
                <template #name="{ item, index }">
                    <div style="color: red; font-weight: 700">{{ item.name + index }}</div>
                </template>
            </m-tabs>
        </div>
        <Controls
            v-show="curTab === tabControlKey"
            :class="{ 'hide-outer-tabs': tabItems.length < 2 }"
            @hover-equip="
                item => {
                    emits('hoverEquip', item);
                }
            "
            @unhover-equip="
                () => {
                    emits('unhoverEquip');
                }
            "
            @click-equip="
                item => {
                    emits('clickEquip', item);
                }
            "
        />
        <AbnormalList
            v-if="isAbnormalRiskEventEnabled()"
            v-show="curTab === tabAbnormalKey"
            class="abnormal-list-warp"
            :abnormal-event-list="abnormalEventList"
            :abnormal-event-list-loading="abnormalEventListLoading"
            :abnormal-event-list-update-time="abnormalEventListUpdateTime"
            :abnormal-event-list-loaded-time="abnormalEventListLoadedTime"
            :show-type="'subPanel'"
        />
    </div>
</template>
<script setup>
import i18n from '@/localization';
import { h } from 'vue';
import { MBadge } from 'meri-plus';
import AbnormalList from '@/views/Common/AbnormalListPlus/index.vue';
import Controls from '../Controls/index.vue';
import useStore from '@/store';
import { getAbnormalDataList } from '@/apis/elevatorSystem';
import useAbnormalData from '@/views/Common/AbnormalListPlus/useAbnormalData';
import { isMeosFrame, isAbnormalRiskEventEnabled } from '@/utils/envUtils';
const currentFloorObj = inject('currentFloorObj');

const tabControlKey = 'control';
const tabAbnormalKey = 'abnormal';
const curTab = ref(tabControlKey);
const emits = defineEmits('unhoverEquip', 'hoverEquip', 'clickEquip');
const allTabItems = [
    {
        id: tabControlKey,
        name: i18n.global.t('meos_control_web.data_statistics')
    },
    {
        id: tabAbnormalKey,
        name: i18n.global.t('meos_control_web.abnormal_event')
    }
];
// meos-frame 宿主下隐藏异常事件页签
const defaulttabItems = ref(isAbnormalRiskEventEnabled() ? allTabItems : allTabItems.filter(item => item.id !== tabAbnormalKey));
const tabItems = ref(defaulttabItems);
const queryAbnormalEventListParams = computed(() => {
    const { base } = useStore();
    const parasm = {
        projectId: base.projectId,
        instanceId: base.projectId,
        instanceType: 'PROJECT',
        runningMonitorType: 'ELEVATOR'
    };
    if (currentFloorObj?.value?.id) {
        parasm.instanceId = currentFloorObj.value.id;
        parasm.instanceType = 'FLOOR';
    }
    return parasm;
});

const { abnormalEventListLoading, abnormalEventListUpdateTime, abnormalEventListLoadedTime, abnormalEventList } = useAbnormalData(
    queryAbnormalEventListParams,
    getAbnormalDataList
);

watch(
    () => abnormalEventList.value,
    curList => {
        if (curList.length > 0) {
            tabItems.value = defaulttabItems.value.map(item => {
                const cur = curList.length;
                if (item.id === 'abnormal' && cur) {
                    return {
                        ...item,
                        renderSlot: {
                            component: h(MBadge, { count: cur, show: true }),
                            style: {
                                margin: '-6px 0px 0px 8px',
                                // 仅在 meos-frame 下补齐徽标插槽高度。
                                minHeight: isMeosFrame() ? '16px' : undefined
                            }
                        }
                    };
                }
                return item;
            });
        } else {
            // 异常页签隐藏后不再操作 renderSlot
            if (tabItems.value[1]) {
                tabItems.value[1].renderSlot = undefined;
            }
        }
    }
);
</script>
<style lang="less" scoped>
.right-signboard-content {
    height: 100%;
    border-radius: 8px;
    background: #fff;
    box-shadow: 0 8px 10px 0 rgba(27, 33, 41, 0.03);
    .tab {
        padding: 12px 16px 12px 16px;
    }
    .count-item {
        color: #ffff;
        padding: 0 5.5px;
        background-color: #f55047;
        border-radius: 9px;
        border: 1px solid #fff;
        height: 18px;
    }
    .abnormal-list-warp {
        margin-top: 0px;
        padding: 0 0 0 16px;
        height: calc(100% - 88px);
    }
}
// meos-frame 宿主下仅剩一个页签时隐藏外层 m-tabs，Controls 高度回填（原内联 calc(100% - 122px) 扣除的 68px 外层页签区）
:deep(.right-control-container.hide-outer-tabs) {
    height: calc(100% - 54px) !important;
}
:deep(.m-badge .badge.has-99) {
    height: 19px;
}
</style>

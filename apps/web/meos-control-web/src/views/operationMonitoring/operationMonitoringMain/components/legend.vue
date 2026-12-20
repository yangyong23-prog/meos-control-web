<template>
    <div class="legend-wrap" :class="curContainerClass?.value">
        <template v-if="showSeSwitchingState">
            <span class="legend-category-name">{{ i18n.global.t('meos_control_web.se_switch_status_colon') }}</span>
            <div class="se-switch legend-item">
                <div class="item legend-item">
                    <closeSwitch></closeSwitch><span class="legend-name">{{ i18n.global.t('meos_control_web.se_close_switch') }}</span>
                </div>
                <div class="item legend-item">
                    <openSwitch></openSwitch><span class="legend-name">{{ i18n.global.t('meos_control_web.se_open_switch') }}</span>
                </div>
                <div class="item legend-item">
                    <unknownSwitch></unknownSwitch><span class="legend-name">{{ i18n.global.t('meos_control_web.unknown') }}</span>
                </div>
            </div>
        </template>
        <span v-if="switchList?.length" class="legend-category-name">{{ i18n.global.t('meos_control_web.switch_status_colon') }}</span>
        <div v-for="(item, index) in switchList" :key="index" class="switch legend-item">
            <i class="mark" :style="{ backgroundImage: `url(${item.imgSrc})` }"></i><span class="legend-name">{{ item.name }}</span>
        </div>
        <div v-if="switchList?.length" class="divide"></div>
        <span class="legend-category-name">{{ i18n.global.t('meos_control_web.device_status_colon') }}</span>
        <div v-for="(item, index) in equipmentList" :key="index" class="equipment legend-item">
            <i class="mark" :style="{ borderColor: item.bgColor, background: item.color }"></i
            ><span class="legend-name"
                >{{ item.name }}
                <template v-if="item.name === i18n.global.t('meos_control_web.power_off')"> (<img src="@/assets/imgs/demand/poverfailure.png" alt="Power Failure" />) </template>
            </span>
        </div>
        <div v-if="pipelineList?.length" class="divide"></div>
        <span v-if="pipelineList?.length" class="legend-category-name">{{ i18n.global.t('meos_control_web.pipeline_colon') }}</span>
        <div v-for="(item, index) in pipelineList" :key="index" class="pipeline legend-item">
            <i class="mark" :style="{ background: item.color }"></i><span class="legend-name">{{ item.name }}</span>
        </div>
    </div>
</template>
<script setup>
import switchOpen from '@/assets/images/operateMonitoring/switch-open.png';
import switchClose from '@/assets/images/operateMonitoring/switch-close.png';
import switchNoData from '@/assets/images/operateMonitoring/switch-nodata.png';
import unknownSwitch from '@/assets/svg/SEEA/unknown-switch.svg';
import closeSwitch from '@/assets/svg/SEEA/close-switch.svg';
import openSwitch from '@/assets/svg/SEEA/open-switch.svg';
import { PERSPECTIVE_DICT } from '@/views/operationMonitoring/constants';
import i18n from '@/localization';
import { isAbnormalRiskEventEnabled } from '@/utils/envUtils';

const props = defineProps({
    // 变配电 分合闸状态：
    showSeSwitchingState: {
        type: Boolean,
        default: false
    },
    equipmentData: {
        type: Array
    },
    switchData: {
        type: Array
    },
    pipelineData: {
        type: Array
    }
});
const curGraphType = inject('curGraphType');
const perspectiveType = inject('perspectiveType');

const legendObj = {
    equipmentData: [
        {
            id: 'normal',
            name: i18n.global.t('meos_control_web.normal'),
            bgColor: '#ffffff',
            color: '#0C9B4A'
        },
        {
            id: 'abnormal',
            name: i18n.global.t('meos_control_web.abnormal'),
            bgColor: '#ffffff',
            color: '#F55047'
        },
        {
            id: 'mismatch',
            name: i18n.global.t('meos_control_web.control_feedback_mismatch'),
            bgColor: '#ffffff',
            color: '#FFB800'
        },
        {
            id: 'offline',
            name: i18n.global.t('meos_control_web.offline'),
            bgColor: '#ffffff',
            color: '#C4C9CF'
        }
    ],
    switchData: [
        {
            id: 'statusOpen',
            name: i18n.global.t('meos_control_web.on'),
            imgSrc: switchOpen
        },
        {
            id: 'statusClose',
            name: i18n.global.t('meos_control_web.off'),
            imgSrc: switchClose
        },
        {
            id: 'noData',
            name: i18n.global.t('meos_control_web.no_data1'),
            imgSrc: switchNoData
        }
    ],
    pipelineData: []
};
const equipmentList = computed(() => {
    const list = props?.equipmentData || legendObj.equipmentData;
    // 禁用异常/风险事件时隐藏“异常”图例
    return isAbnormalRiskEventEnabled() ? list : list.filter(item => item.id !== 'abnormal');
});

const switchList = computed(() => props?.switchData || legendObj.switchData);

const pipelineList = computed(() => props?.pipelineData || legendObj.pipelineData);

// 当前容器的css class（背景色）
const curContainerClass = computed(() => {
    return perspectiveType.value === PERSPECTIVE_DICT.RELATIONAL_PERSPECTIVE ? 'SYSTEM_GRAPH' : curGraphType;
});
</script>
<style lang="less" scoped>
.legend-wrap {
    max-width: calc(100% - 85px);
    width: max-content;
    display: flex;
    align-items: center;
    padding: 11px 20px;
    border-radius: 4px 4px 0px 0px;
    background: @legend-system-bg;
    flex-wrap: wrap;
    row-gap: 8px;
    font-size: 12px;
    white-space: nowrap;
    pointer-events: none;

    &.SYSTEM_GRAPH {
        background: @legend-system-bg;
    }

    &.WHOLO_BUILD_GRAPH,
    &.FLOOR_GRAPH {
        background: @legend-floor-bg;
    }

    &.SPACE_3D_GRAPH {
        background: @legend-space-3d-bg;

        .legend-category-name {
            color: @grey-100;
        }

        .legend-name {
            color: @grey-400;
        }
    }

    .legend-category-name {
        font-weight: 700;
    }

    .legend-item {
        display: flex;
        align-items: center;
        margin-right: 12px;

        &:last-child {
            margin-right: 0;
        }
    }

    .legend-name {
        display: flex;
        align-items: center;
        color: @grey-600;
        img {
            display: inline-block;
            width: 16px;
            height: 16px;
        }
    }

    .divide {
        width: 1px;
        height: 14px;
        background: @grey-400;
        margin: 0 14px 0 2px;
    }

    .equipment .mark {
        display: inline-block;
        margin-right: 4px;
        width: 8px;
        height: 8px;
        border-radius: 10px;
        border: 2px solid #fff;
        box-sizing: content-box;
    }

    .pipeline .mark {
        display: inline-block;
        width: 14px;
        height: 3px;
        margin-right: 4px;
    }

    .switch .mark {
        display: inline-block;
        width: 18px;
        height: 18px;
        background-size: cover;
        background-repeat: no-repeat;
        margin-right: 4px;
    }
    .se-switch .item {
        display: flex;
        align-items: center;
        gap: 4px;
    }
}
</style>

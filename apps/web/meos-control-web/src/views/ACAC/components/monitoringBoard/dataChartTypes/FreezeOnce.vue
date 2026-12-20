<template>
    <CardContainer>
        <CardContainerItem v-for="(item, index) in dataList" :key="item.name" :span="span(index + 1)" :style="{ height: `${height}px` }">
            <CardBox>
                <template #title>{{ item.name }}</template>
                <template #operate>
                    <div class="fcc auxiliaryLine" style="gap: 8px">
                        <m-checkbox v-if="item.auxiliaryLine" v-model="item.model" @change="handleAuxiliaryLineChange(index)">
                            {{ i18n.global.t('meos_control_web.outdoor_db_temp_aux_line') }}&nbsp;
                            <div class="line-box"></div>
                        </m-checkbox>

                        <m-select
                            v-if="item.objType === EQUIPMENT_TYPE && list.length"
                            v-model="selectValue"
                            :options="list"
                            mode="tags"
                            :max-tag-count="2"
                            :max-tag-width="78"
                            multiple
                            has-confirm
                            has-check-all
                            :size="200"
                        >
                        </m-select>
                    </div>
                </template>
                <template #legend>
                    <ChartLegend
                        ref="ChartLegendRefs"
                        :legends="handleChartData(item)"
                        :name-key="item.objType === INFOCODE_TYPE ? 'infoCode' : 'object'"
                        @click-item="data => handleLegendClick(data, index)"
                    />
                </template>
                <template #chart>
                    <EchartsPieAndLineBox ref="echartsRefs" :tooltip-formatter="tooltipFormatter" :data="[...getTemperature(item, index), ...handleChartData(item)]" />
                </template>
            </CardBox>
        </CardContainerItem>
    </CardContainer>
</template>

<script setup>
import i18n from '@/localization';
import dayjs from 'dayjs';
import CardContainer from '../cardContainer/index.vue';
import CardContainerItem from '../cardContainer/CardContainerItem.vue';
import CardBox from '../components/CardBox.vue';
import EchartsPieAndLineBox from '@/components/echarts/EchartsPieAndLineBox.vue';
import ChartLegend from '@/components/echarts/ChartLegend.vue';
import { EQUIPMENT_TYPE, INFOCODE_TYPE } from '@/views/ACAC/variables';
import { useErrorMessage } from '@/utils/tools';
const props = defineProps({
    echartDatas: {
        type: Array,
        default: () => []
    },
    height: {
        type: Number,
        default: 0
    },
    equipmentList: {
        type: Array,
        default: () => []
    },
    outdoorWeather: {
        type: Object,
        default: () => ({})
    }
});
const ChartLegendRefs = ref([]);
const selectValue = ref([]);
const list = ref([]);
const handleChartData = data => {
    let arr = [];
    if (data.objType === EQUIPMENT_TYPE && selectValue.value.length) {
        arr = data.chartArr.filter(item => selectValue.value.includes(item.object.isDualCondition));
    } else {
        arr = data.chartArr;
    }
    arr.sort((a, b) => {
        if (a?.object && b?.object) {
            const ret = a?.object?.name.localeCompare(b?.object?.name, 'zh', {
                numeric: true,
                sensitivity: 'base'
            });
            if (ret) {
                return ret;
            }
        }
        return a.name?.localeCompare(b?.name, 'zh', {
            numeric: true,
            sensitivity: 'base'
        });
    });
    return arr.map(item => ({
        ...item,
        symbol: 'emptyCircle',
        symbolSize: 4, // 圆点大小，单位 px
        itemStyle: {
            ...item.itemStyle,
            color: item.lineStyle.color, // 空心圆描边与曲线同色
            borderWidth: 2 // 描边粗细
        },
        emphasis: {
            ...item.emphasis,
            scale: false // 禁用 hover 时自动放大，保持指定大小
        }
    }));
};
const getTemperature = data => {
    if (data.chartArr.length <= 0) {
        return [];
    }
    const outdoorWeather = structuredClone(props.outdoorWeather);
    const chartConfig = outdoorWeather.historyData?.temperature?.chartConfigs?.[0];
    const temperature = chartConfig?.chartArr?.[0];
    if (temperature) {
        temperature.lineStyle.color = '#626C78';
        temperature.lineStyle.type = 'dashed';
        temperature.xAxisIndex = 1;
        temperature.zlevel = 1;
        temperature.itemStyle = {
            color: '#626C78'
        };
        temperature.symbol = 'none';
        temperature.showSymbol = false;
        temperature.yAxisIndex = data.unit === temperature.unit ? 0 : 1;
        temperature.data.forEach(item => {
            item.lineStyle = temperature.lineStyle;
        });
    }
    return temperature && data.model === 'checked' ? [temperature] : [];
};
const tooltipFormatter = arr => {
    const tips = arr.sort((a, b) => b.axisIndex - a.axisIndex);
    const itemFun = item => {
        const color = item.data?.parentlineStyle?.color || item.color;
        const icon = {
            solid: `<span class="echarts-tooltip-icon" style="background-color: ${color}"></span>`,
            dashed: `<span class="echarts-tooltip-icon" style="background: repeating-linear-gradient(90deg, ${color}, ${color} 2px, var(--gray-0) 2px, var(--gray-0) 4px);"></span>`
        };
        return `
            ${icon[item.data.lineStyle.type]}
            <span class="echarts-tooltip-name">${item.data[item.data.key]}：</span>
            <span class="echarts-tooltip-value">${item.data.value === null ? '--' : item.data.value}${item.data.unit}</span>
        `;
    };
    const time = arr[1]?.data?.time || arr[0].data.time;
    if (arr[0].axisIndex === 1) {
        const chartConfig = props.outdoorWeather?.historyData?.temperature?.chartConfigs?.[0]?.chartArr?.[0];
        if (chartConfig && chartConfig.data) {
            const temp = chartConfig.data.find(item => item.time === time);
            if (temp) {
                tips[0].data.value = temp.value;
            } else {
                tips.shift();
            }
        } else {
            tips.shift();
        }
    }
    const content = `
        <div class="echarts-tooltip-chart">
            <div class="echarts-tooltip-title">
                ${dayjs(arr[1]?.data?.time || arr[0].data.time).format(i18n.global.t('meos_control_web.date_format4'))}
            </div>
            ${tips
                .map(
                    (item, i) => `
                <div class="echarts-tooltip-item fc">
                    ${itemFun(item)}
                </div>
            `
                )
                .join('')}
        </div>`;

    return content;
};
const handleAuxiliaryLineChange = i => {
    ChartLegendRefs.value[i].init();
};
const span = i => {
    const { length } = props.echartDatas;
    if (i === length && i % 2 !== 0) {
        return 12;
    }
    return 6;
};
const echartsRefs = ref(null);
const handleLegendClick = (item, index) => {
    item.legendShow = !item.legendShow;
    // 触发图表 legend 切换事件
    echartsRefs.value[index].legendToggleSelectFun(item.name, item.legendShow);
};
const initEquipmentTypes = () => {
    const bases = props.equipmentList.filter(item => item.isDualCondition === '0');
    const duals = props.equipmentList.filter(item => item.isDualCondition === '1');
    if (bases.length) {
        list.value.push({ name: i18n.global.t('meos_control_web.base_load'), id: '0' });
        selectValue.value.push('0');
    }
    if (duals.length) {
        list.value.push({ name: i18n.global.t('meos_control_web.dual_mode'), id: '1' });
        selectValue.value.push('1');
    }
};
watch(
    () => selectValue.value,
    (newVal, oldVal) => {
        if (newVal?.length === 0) {
            useErrorMessage(i18n.global.t('meos_control_web.at_least_one'));
            selectValue.value = structuredClone(oldVal);
        }
    }
);
const dataList = ref([]);
onMounted(() => {
    props.echartDatas.forEach(item => {
        item.model = 'uncheck';
    });
    dataList.value = structuredClone(props.echartDatas);
    initEquipmentTypes();
});
</script>
<style lang="less" scoped>
.auxiliaryLine {
    :deep(.m-checkbox-label) {
        display: flex;
        align-items: center;
    }
}
.line-box {
    width: 18px;
    height: 3px;
    background: repeating-linear-gradient(90deg, #7188a6, #7188a6 3px, var(--gray-0) 3px, var(--gray-0) 5px);
}
</style>

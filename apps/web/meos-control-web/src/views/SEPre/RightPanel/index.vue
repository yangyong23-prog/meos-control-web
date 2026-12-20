<template>
    <!-- 禁用异常/风险事件：右侧面板仅异常列表，整体隐藏 -->
    <div v-if="isAbnormalRiskEventEnabled()" class="right-panel-container">
        <AbnormalList
            :abnormal-event-list="abnormalEventList"
            :abnormal-event-list-loading="abnormalEventListLoading"
            :abnormal-event-list-update-time="abnormalEventListUpdateTime"
            :abnormal-event-list-loaded-time="abnormalEventListLoadedTime"
        />
    </div>
</template>

<script setup>
import AbnormalList from '@/views/Common/AbnormalListPlus/index.vue';
import { isAbnormalRiskEventEnabled } from '@/utils/envUtils';
import { abnormalEventListKey, abnormalEventListLoadingKey, abnormalEventListUpdateTimeKey, abnormalEventListLoadedTimeKey } from '../hooks/useAbnormalList';
const abnormalEventList = inject(abnormalEventListKey);
const abnormalEventListLoading = inject(abnormalEventListLoadingKey);
const abnormalEventListUpdateTime = inject(abnormalEventListUpdateTimeKey);
const abnormalEventListLoadedTime = inject(abnormalEventListLoadedTimeKey);
</script>

<style lang="less" scoped>
.right-panel-container {
    width: 100%;
    height: 100%;
    border-radius: 8px;
    background: #fff;
    padding: 16px 0 16px 16px;
}
</style>

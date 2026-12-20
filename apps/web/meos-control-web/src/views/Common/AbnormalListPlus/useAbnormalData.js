import { queryAbnormalEventList } from '@/apis/systemDiagram';
import { getDayjsTz, SUCCESSCODE } from '@/utils/globalVariables';
import dayjs from 'dayjs';
import { onMounted, onUnmounted } from 'vue';
import { isAbnormalRiskEventEnabled } from '@/utils/envUtils';

export default (queryDataRef, customRequest) => {
    const abnormalEventList = ref([]);
    const abnormalEventCount = ref(null);
    const abnormalEventListUpdateTime = ref(null);
    const abnormalEventListLoadedTime = ref('');
    const abnormalEventListLoading = ref(true);

    let timer = null;

    async function onQueryAbnormalEventList(hasLoding = false) {
        if (!queryDataRef.value) {
            abnormalEventListLoading.value = false;
            return;
        }

        if (hasLoding) {
            abnormalEventListLoading.value = true;
            abnormalEventCount.value = 0;
        }

        const requestFn = customRequest || queryAbnormalEventList;

        try {
            const res = await requestFn(queryDataRef.value);
            if (res.code === SUCCESSCODE) {
                abnormalEventList.value = res.data;
                abnormalEventCount.value = Number(res.total || abnormalEventList.value.length);
                abnormalEventListUpdateTime.value = getDayjsTz().format('YYYY-MM-DD HH:mm');
                abnormalEventListLoadedTime.value = getDayjsTz().format('YYYY-MM-DD HH:mm');
            }
        } finally {
            abnormalEventListLoading.value = false;
        }
    }

    function loopRequestAbnormalEventList() {
        // meos-frame 宿主下禁用异常/风险事件：不发请求、不建轮询定时器，列表保持空
        if (!isAbnormalRiskEventEnabled()) {
            timer && clearInterval(timer);
            abnormalEventList.value = [];
            abnormalEventCount.value = 0;
            abnormalEventListLoading.value = false;
            abnormalEventListLoadedTime.value = getDayjsTz().format('YYYY-MM-DD HH:mm');
            return;
        }
        timer && clearInterval(timer);
        onQueryAbnormalEventList(true);
        timer = setInterval(() => {
            onQueryAbnormalEventList();
        }, 1000 * 60);
    }

    watch(
        queryDataRef,
        () => {
            loopRequestAbnormalEventList();
        },
        {
            immediate: true
        }
    );

    onUnmounted(() => {
        clearInterval(timer);
    });

    return {
        abnormalEventListLoading,
        abnormalEventListUpdateTime,
        abnormalEventListLoadedTime,
        abnormalEventCount,
        abnormalEventList
    };
};

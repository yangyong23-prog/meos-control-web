// @ts-ignore
import emitter from '@/utils/bus';
import { PAGE_BROADCAST } from '@/utils/SSEEventTypes';
import DockSingleton from '@/hooks/responsiveDock';
import iotExpireManager from '@/utils/iotExpireManager';
import { writeWssIotDataToDock } from '@/hooks/wssIotDataHandling';

export default globalSocket => {
    const { setIotData, setCustomInfo, getIotData } = DockSingleton.getInstance();
    const handleIotWssData = resData => {
        // 系统与设备消息共用一个写池入口，页面通过响应式池直接感知更新。
        return writeWssIotDataToDock(resData, { setIotData, setCustomInfo, getIotData });
    };
    const handlerSocketData = socketReponse => {
        try {
            const resData = JSON.parse(socketReponse.data);
            if (resData.webType === PAGE_BROADCAST) {
                const arr =
                    resData.pageBroadcastContents &&
                    resData.pageBroadcastContents.length &&
                    resData.pageBroadcastContents.map(item => {
                        item.systemId = resData.systemId;
                        return item;
                    });
                if (arr?.length) {
                    emitter.emit('refreshNotify', arr);
                }
            }
            // 只有业务过滤通过并已写池的数据才登记过期，避免无效 WSS 到期后误清空池值。
            if (handleIotWssData(resData)) {
                // 过期管理器和响应池分别持有独立对象，避免过期清空提前修改池值。
                iotExpireManager.addIot(structuredClone(resData), 'WS');
            }
        } catch (e) {
            console.error('解析socket消息失败:', e);
        }
    };

    const handleIotExpire = iotRecord => {
        if (iotRecord?.from !== 'WS' || !iotRecord.data) return;
        // 过期消息继续走相同业务过滤，并通过唯一入口清空池中实时值。
        handleIotWssData({
            ...iotRecord.data,
            dataValue: undefined,
            dataValueName: undefined,
            invalid: 0
        });
    };

    onMounted(() => {
        iotExpireManager.addEventListener('expire', handleIotExpire);
        globalSocket.value?.onmessage(handlerSocketData);
        globalSocket.value?.connect();
    });
    onBeforeUnmount(() => {
        iotExpireManager.removeEventListener('expire', handleIotExpire);
        globalSocket.value?.removeOnmessage(handlerSocketData);
    });

    return {};
};

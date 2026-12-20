import { INFO_EXTEND_SET } from '@/utils/SSEEventTypes';
import { isIotInfoType, isRiskEventInfoType } from '@/utils/infoTemplate';

const SYSTEM_PARAM_SET_INFO_CODES = [
    'coolWaterReturnTempSet',
    'coolWaterDetaTempSet',
    'distributorCollectorDetaPressSet',
    'branchDetaTempSet',
    'branchDetaPressSet',
    'branchDetaTemp',
    'branchDetaPress'
];

// 系统级 WSS 只接收既有白名单参数和扩展设置消息。
export const isSystemIotWssData = data => {
    return data?.webType === INFO_EXTEND_SET || (data?.webType === 'PARAM_SET' && SYSTEM_PARAM_SET_INFO_CODES.includes(data?.infoCode));
};

// 设备级 WSS 保留详情业务原有的有效性和特殊点位过滤规则。
export const isDeviceIotWssData = data => {
    if (data?.dataStatus !== 1 || data?.invalid !== 0 || data?.type !== 0 || data?.webType !== 'PARAM_SET') {
        return false;
    }
    return !(data.infoCode === 'orderFailAlarm' && data.dataValue === '3');
};

export const shouldWriteWssIotData = data => {
    return Boolean(data?.objectId && data?.infoCode && (isSystemIotWssData(data) || isDeviceIotWssData(data)));
};

const getCustomInfoType = (data, getIotData) => {
    const isCustomType = infoCodeType => infoCodeType && !isIotInfoType(infoCodeType) && !isRiskEventInfoType(infoCodeType);
    if (isCustomType(data?.infoCodeType)) return data.infoCodeType;
    if (typeof getIotData !== 'function') return null;

    const objectInfo = getIotData(data.objectId);
    const initialInfo = Object.values(objectInfo || {}).find(info => info?.infoCode === data.infoCode && isCustomType(info.infoCodeType));
    return initialInfo?.infoCodeType || null;
};

// 每条有效 WSS 消息只在此处写池，并与过期管理器持有的消息对象断开引用。
export const writeWssIotDataToDock = (data, dockWriter) => {
    const { setIotData, setCustomInfo, getIotData } = dockWriter || {};
    if (!shouldWriteWssIotData(data)) {
        return false;
    }
    const dockData = structuredClone(data);
    const customInfoType = isDeviceIotWssData(data) ? getCustomInfoType(data, getIotData) : null;
    if (customInfoType) {
        if (typeof setCustomInfo !== 'function') return false;
        setCustomInfo(data.objectId, dockData, customInfoType, data.infoCode);
        return true;
    }
    if (typeof setIotData !== 'function') return false;
    setIotData(data.objectId, data.infoCode, dockData);
    return true;
};

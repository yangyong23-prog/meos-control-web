/*
此hook用于加载动态数据，并放入响应池子
1.iot数据加载处理
*/
import DockSingleton from '@/hooks/responsiveDock';
import BdtpInfoSingleton from '@/hooks/responsiveBdtpInfo';
import { listInfoCodeConfigsByObjectCommon, listDangerEventsByDangerObject, batchQueryInfoCode } from '@/apis/public';
import { SUCCESSCODE } from '@/utils/globalVariables';
import { isRiskEventInfoType, isIotInfoType, isValueIotInfoType } from '@/utils/infoTemplate';
import { listInfoCodes } from '@/apis/common';
import { DANGER_EVENT_MONITORING_SITUATION } from '@/utils/SSEEventTypes';
import iotExpireManager from '@/utils/iotExpireManager';
import { isAbnormalRiskEventEnabled } from '@/utils/envUtils';
import {
    listPumpGroupStrategy,
    listRunningStrategy,
    queryFanAndWaterValveByCoolingTowerId,
    queryInfoCodeConfigByObjectIds,
    queryPumpGroupByWaterPump,
    querySingleAbnormalEventList,
    querySystemRunningParam
} from '@/apis/systemDiagram';
// 转换为点语法获取分组
function convertToDotNotation(obj) {
    function process(currentObj) {
        if (currentObj.relInfoCodeGroupConfigs) {
            currentObj.relInfoCodeGroupConfigs?.forEach(group => {
                currentObj[group.groupCode] = group;
                process(group);
            });
        } else if (currentObj.groupChildren) {
            currentObj.groupChildren?.forEach(group => {
                currentObj[group.groupCode] = group;
                process(group);
            });
        }
    }
    process(obj);
}

export default () => {
    const { setIotData, setCustomInfo, setAbnormalEvent, clearAbnormalEventsList, setObjectDanegerEvent } = DockSingleton.getInstance();
    const { setBdtpInfoData } = BdtpInfoSingleton.getInstance();

    // 将初始化接口中的单个信息点按类型写入全局池。
    const _writeInitialInfoCodeToDock = (info, objectId) => {
        const targetObjectId = info?.objectId || objectId;
        if (!targetObjectId || !info?.infoCode) return;

        // 池中保存独立副本，避免页面对接口结构做格式化时反向修改池数据。
        const infoData = structuredClone({ ...info, objectId: targetObjectId });
        if (!info.infoCodeType || isIotInfoType(info.infoCodeType)) {
            setIotData(targetObjectId, info.infoCode, infoData);
            return;
        }
        if (isRiskEventInfoType(info.infoCodeType)) {
            // meos-frame 宿主下禁用异常/风险事件，初始化内嵌异常数据不写池
            if (isAbnormalRiskEventEnabled() && Array.isArray(info.dataValue)) {
                info.dataValue.forEach(event => setAbnormalEvent(event));
            }
            return;
        }
        setCustomInfo(targetObjectId, infoData, info.infoCodeType, info.infoCode);
    };

    // 递归处理运行监控初始化接口中的信息点和关联信息点。
    const _writeNestedInitialIotData = (data, inheritedObjectId) => {
        if (Array.isArray(data)) {
            data.forEach(item => _writeNestedInitialIotData(item, inheritedObjectId));
            return;
        }
        if (!data || typeof data !== 'object') return;

        let currentObjectId = data.objectId || inheritedObjectId;
        if (!data.infoCode && data.id && (data.classCode || data.localName || data.objectLocalName)) {
            currentObjectId = data.id;
        }
        if (data.infoCode) {
            _writeInitialInfoCodeToDock(data, currentObjectId);
        }

        Object.entries(data).forEach(([key, value]) => {
            // extendInfo 中的公式变量只是点位依赖描述，不能作为真实信息点写入池中。
            if (key === 'extendInfo') return;
            if (value && typeof value === 'object') {
                _writeNestedInitialIotData(value, currentObjectId);
            }
        });
    };

    // extraInfo 是状态信息点的键值映射，需要补齐成标准 IoT 数据后写池。
    const _writeExtraInfoToDock = (extraInfo, objectId) => {
        if (!objectId || !extraInfo || typeof extraInfo !== 'object') return;

        Object.entries(extraInfo).forEach(([infoCode, dataValue]) => {
            if (dataValue !== null && typeof dataValue === 'object') return;
            setIotData(objectId, infoCode, { objectId, infoCode, dataValue });
        });
    };

    // 查询信息点配置接口按 objectId 返回对象映射，统一拆出实时值写池。
    const writeInfoCodeConfigDataToResponsiveDock = originData => {
        if (!originData || typeof originData !== 'object') return;
        Object.entries(originData).forEach(([objectId, objectData]) => {
            const targetObjectId = objectData?.objectId || objectData?.id || objectId;
            _writeNestedInitialIotData(objectData, targetObjectId);
            _writeExtraInfoToDock(objectData?.extraInfo, targetObjectId);
        });
    };

    // 运行参数接口直接返回页面展示结构，需要通过请求参数补齐顶层对象 ID。
    const writeSystemRunningParamDataToResponsiveDock = (originData, objectId) => {
        if (!originData || typeof originData !== 'object') return;
        _writeNestedInitialIotData(originData, objectId);
        _writeExtraInfoToDock(originData.extraInfo, objectId);
    };

    // 泵组策略将实际值和设定值收敛为标准点位，结构数据仍原样返回页面。
    const writePumpGroupStrategyDataToResponsiveDock = (originData, writeRunStatus = false) => {
        originData?.forEach?.(item => {
            const objectId = item?.objectId;
            const runningPlan = item?.runningPlan;
            const setInfoCode = runningPlan?.branchDetaSetType;
            const branchDetaSet = runningPlan?.branchDetaSet;
            _writeNestedInitialIotData(item, objectId);
            if (writeRunStatus && objectId) {
                const runStatus = item?.runStatus;
                setIotData(objectId, 'enableCtrl', {
                    objectId,
                    infoCode: 'enableCtrl',
                    dataValue: runStatus == null ? null : runStatus === 'OPEN' ? '1' : '0'
                });
            }
            if (!objectId || !setInfoCode || !branchDetaSet) return;

            const commonData = {
                objectId,
                unit: runningPlan.branchDetaSetUnit
            };
            setIotData(objectId, setInfoCode, {
                ...commonData,
                infoCode: setInfoCode,
                dataValue: branchDetaSet.settingValue,
                dataTime: item?.fieldNameAndInterveneEndTime?.branchDetaSet
            });

            const actualInfoCode = setInfoCode.replace(/Set$/, '');
            setIotData(objectId, actualInfoCode, {
                ...commonData,
                infoCode: actualInfoCode,
                dataValue: branchDetaSet.actualValue
            });
        });
    };

    const _deepHandleInfoCodeConfig = (configGroup, obj) => {
        configGroup.relInfoCodeConfigs?.forEach?.(info => {
            if (isIotInfoType(info.infoCodeType)) {
                setIotData(obj.id, info.infoCode, info);
                if (info.relInfoCodeConfig) {
                    //兼容信息点下嵌套单个信息点  单个信息点为relInfoCodeConfig组装成多信息点数组relInfoCodeConfigs
                    _deepHandleInfoCodeConfig({ relInfoCodeConfigs: [info.relInfoCodeConfig] }, obj);
                }
                if (info.relInfoCodeConfigs) {
                    //兼容信息点下嵌套多个信息点
                    _deepHandleInfoCodeConfig(info, obj);
                }
            } else if (isRiskEventInfoType(info?.infoCodeType)) {
                //
                // meos-frame 宿主下禁用异常/风险事件，内嵌异常数据不写池
                if (isAbnormalRiskEventEnabled() && info.dataValue && Array.isArray(info.dataValue)) {
                    // 对于异常事件详情的，放入池子
                    info.dataValue.forEach(riskObj => {
                        setAbnormalEvent(riskObj);
                    });
                }
            } else {
                // 自定义信息点
                setCustomInfo(obj.id, info, info.infoCodeType, info.infoCode);

                // 对于信息点值是对象数组的(如关联设备)，再深度遍历
                if (Array.isArray(info.dataValue) && info.dataValue?.some(it => it.relInfoCodeGroupConfigs?.length > 0)) {
                    info.dataValue.forEach(relObj => {
                        relObj?.relInfoCodeGroupConfigs?.forEach(rCfg => {
                            _deepHandleInfoCodeConfig(rCfg, relObj);
                        });
                    });
                } else if (Array.isArray(info.dataValue)) {
                    if (isValueIotInfoType(info.infoCodeType)) {
                        info.dataValue.forEach(iotObj => {
                            setIotData(obj.id, iotObj.infoCode, iotObj);
                        });
                    }
                }
            }
        });
        configGroup?.groupChildren?.forEach(childrenConfig => {
            _deepHandleInfoCodeConfig(childrenConfig, obj);
        });
    };

    const _makeInfoCodeMapData = originData => {
        originData?.forEach(obj => {
            obj.relInfoCodeGroupConfigs?.forEach(group => {
                _deepHandleInfoCodeConfig(group, obj);
            });
            convertToDotNotation(obj);
            idDynaData.value[obj.id] = obj;
        });
    };

    // 将查询的根据信息点模版配置的数据，写入响应式池子
    const writeDataToResponsiveDock = originData => {
        _makeInfoCodeMapData(originData);
    };

    const idDynaData = ref({});
    const initDangerEventIds = ref([]);

    const loadDynaDataWithIotHandling = async (parames, customRequestFn, signal, config) => {
        if (parames?.objectIds?.length > 0) {
            const res = await (customRequestFn || listInfoCodeConfigsByObjectCommon)(parames, signal, config);

            if (res?.code === SUCCESSCODE) {
                try {
                    _makeInfoCodeMapData(res.data);
                } catch (error) {
                    console.log(error);
                }
            }
            return res;
        } else {
            return {
                code: SUCCESSCODE,
                data: []
            };
        }
    };
    const loadDynaTableListDataWithIotHandling = async (parames, customRequestFn, signal, config) => {
        if (parames?.runningMonitorType) {
            const res = await (customRequestFn || listInfoCodeConfigsByObjectCommon)(parames, signal, config);
            if (res?.code === SUCCESSCODE) {
                try {
                    _makeInfoCodeMapData(res.data);
                } catch (error) {
                    console.log(error);
                }
            }
            return res;
        } else {
            return {
                code: SUCCESSCODE,
                data: []
            };
        }
    };
    const loadBatchQueryInfoCodeIotHandling = async (parames, customRequestFn, signal) => {
        if (parames?.object?.length) {
            // parames.object.forEach(object => {
            //     object.infoCodes.forEach(infoCode => {
            //         setIotData(object.objectId, infoCode, { infoCode, dataValue: undefined, objectId: object.objectId });
            //     });
            // });
            const res = await (customRequestFn || batchQueryInfoCode)(parames, signal);
            if (res?.code === SUCCESSCODE) {
                try {
                    res.data.forEach(object => {
                        setIotData(object.objectId, object.infoCode, object);
                        try {
                            if (object.infoCode === 'rcRunStatus') {
                                iotExpireManager?.addIot(object, 'API');
                            }
                        } catch (error) {
                            console.log('iotExpireManager add:', error);
                        }
                    });
                } catch (error) {
                    console.log(error);
                }
            }
            return res;
        } else {
            return {
                code: SUCCESSCODE,
                data: []
            };
        }
    };

    // 运行监控信息点配置初始化：请求成功后先写池，再由调用方消费原始结构。
    const loadInfoCodeConfigByObjectIdsWithHandling = async parames => {
        const res = await queryInfoCodeConfigByObjectIds(parames);
        if (res?.code === SUCCESSCODE) {
            writeInfoCodeConfigDataToResponsiveDock(res.data);
        }
        return res;
    };

    // 系统运行参数初始化：兼容现有两种成功响应格式，写池后原样返回页面。
    const loadSystemRunningParamWithHandling = async parames => {
        const res = await querySystemRunningParam(parames);
        if (res?.code === SUCCESSCODE || res?.result === 'success') {
            const objectId = parames?.objectIds?.[0] || parames?.systemId;
            writeSystemRunningParamDataToResponsiveDock(res.data, objectId);
        }
        return res;
    };

    // 泵组策略初始化：统一写入实际值和设定值。
    const loadPumpGroupStrategyWithHandling = async parames => {
        const res = await listPumpGroupStrategy(parames);
        if (res?.code === SUCCESSCODE) {
            writePumpGroupStrategyDataToResponsiveDock(res.data);
        }
        return res;
    };

    // 末级泵组运行策略初始化：开关、设定值和实际值先写池，页面只保留策略结构。
    const loadRunningStrategyWithHandling = async (systemId, systemType, hasError = true) => {
        const res = await listRunningStrategy(systemId, systemType, hasError);
        if (res?.code === SUCCESSCODE) {
            writePumpGroupStrategyDataToResponsiveDock(res.data, true);
        }
        return res;
    };

    // 冷却塔关联风机、水阀初始化：以关联设备 ID 为池键写入信息点。
    const loadFanAndWaterValveByCoolingTowerIdWithHandling = async parames => {
        const res = await queryFanAndWaterValveByCoolingTowerId(parames);
        if (res?.code === SUCCESSCODE) {
            res.data?.forEach?.(group => {
                group?.children?.forEach?.(item => {
                    if (!item?.id) return;

                    // 此接口的信息点没有 objectId，需要显式继承所属风机或水阀的设备 ID。
                    _writeNestedInitialIotData(item, item.id);
                    // 关联设备的聚合告警值是结构上的标量，也需要进入池中供状态展示统一读取。
                    if (Object.prototype.hasOwnProperty.call(item, 'isAlarm')) {
                        _writeExtraInfoToDock({ isAlarm: item.isAlarm }, item.id);
                    }
                });
            });
        }
        return res;
    };

    // 水泵关联泵组初始化：页面保留结构，信息点统一进入池子。
    const loadPumpGroupByWaterPumpWithHandling = async parames => {
        const res = await queryPumpGroupByWaterPump(parames);
        if (res?.code === SUCCESSCODE) {
            _writeNestedInitialIotData(res.data, parames?.objectId);
        }
        return res;
    };

    // 单设备异常列表初始化：异常数据写入池子的异常事件域。
    const loadSingleAbnormalEventListWithHandling = async (parames, signal) => {
        // meos-frame 宿主下禁用异常/风险事件，不发请求，返回空结果
        if (!isAbnormalRiskEventEnabled()) {
            return { code: SUCCESSCODE, data: [] };
        }
        const res = await querySingleAbnormalEventList(parames, signal);
        if (res?.code === SUCCESSCODE) {
            clearAbnormalEventsList([parames.objectId]);
            res.data?.forEach?.(event => setAbnormalEvent(event));
        }
        return res;
    };

    //风险事件
    const loadDangerEventsListWithHandling = async (parames, customRequestFn, signal) => {
        // meos-frame 宿主下禁用异常/风险事件，不发请求，返回空结果
        if (!isAbnormalRiskEventEnabled()) {
            return { code: SUCCESSCODE, data: [] };
        }
        if (parames?.objectIds?.length > 0) {
            if (import.meta.env.VITE_DEV_MODE && sessionStorage.getItem('isApifoxMock')) {
                parames.objectIds = parames.objectIds.slice(0, sessionStorage.getItem('isApifoxMock') * 1);
            }
            const res = await (customRequestFn || listDangerEventsByDangerObject)(parames, signal);
            if (res?.code === SUCCESSCODE) {
                const allEventIdsSet = new Set();
                res.data?.forEach(dangerEvent => {
                    if (dangerEvent?.dangerEventId) {
                        allEventIdsSet.add(dangerEvent.dangerEventId);
                        const initInfo = {
                            instanceTreeId: dangerEvent.dangerEventId,
                            oldMonitoringSituations: [],
                            newMonitoringSituations: dangerEvent.monitoringSituations
                        };
                        setCustomInfo(dangerEvent.dangerEventId, initInfo, DANGER_EVENT_MONITORING_SITUATION);
                    }
                    setObjectDanegerEvent(dangerEvent);
                });
                initDangerEventIds.value = [...allEventIdsSet];
            }
            return res;
        } else {
            return {
                code: SUCCESSCODE,
                data: []
            };
        }
    };
    const loadBdtpDataHandling = async ({ classCodes = [] }) => {
        if (classCodes.length) {
            const res = await listInfoCodes({ classCodes });
            if (res.code === SUCCESSCODE) {
                res.data?.forEach(bdtp => {
                    setBdtpInfoData(bdtp.classCode, bdtp.code, bdtp);
                });
            }
            return res;
        } else {
            return {
                code: SUCCESSCODE,
                data: []
            };
        }
    };

    return {
        loadDynaDataWithIotHandling,
        idDynaData,
        writeDataToResponsiveDock,
        loadDangerEventsListWithHandling,
        loadBatchQueryInfoCodeIotHandling,
        loadInfoCodeConfigByObjectIdsWithHandling,
        loadSystemRunningParamWithHandling,
        loadPumpGroupStrategyWithHandling,
        loadRunningStrategyWithHandling,
        loadFanAndWaterValveByCoolingTowerIdWithHandling,
        loadPumpGroupByWaterPumpWithHandling,
        loadSingleAbnormalEventListWithHandling,
        loadDynaTableListDataWithIotHandling,
        loadBdtpDataHandling,
        initDangerEventIds,
        _makeInfoCodeMapData
    };
};

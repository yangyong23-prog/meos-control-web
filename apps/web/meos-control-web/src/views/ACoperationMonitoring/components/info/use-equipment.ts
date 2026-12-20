// @ts-ignore
import i18n from '@/localization';
import { Ref, watch, onUnmounted, onMounted, nextTick, computed, inject, ref } from 'vue';
import { EquipmentNodes, FanList, IOTObject } from '../../types';
import { SUCCESSCODE } from '@/utils/globalVariables';
import { getObjectTag } from '@/apis/airterminalxplantrunmonitor';
import { getRunMode, getSystemRunningConditionInfo, infoCodeMap, setInfoCode } from '../../../ACoperationMonitoring/use-utils';
import { MLoading, useZIndex } from 'meri-plus';
import { EQSTATUS, HASRCRUNSTATUS } from '../../../ACoperationMonitoring/coolVariables';
import { isEdge } from '@/utils/envUtils';
import dataDockHandling from '@/hooks/dataDockHandling';
import DockSingleton from '@/hooks/responsiveDock';
import { isIotInfoType, isRiskEventInfoType } from '@/utils/infoTemplate';
import dayjs from 'dayjs';

const { loadFanAndWaterValveByCoolingTowerIdWithHandling, loadPumpGroupByWaterPumpWithHandling, loadSingleAbnormalEventListWithHandling } = dataDockHandling();
const { getIotData, getCustomInfo } = DockSingleton.getInstance();
const EQUIPMENT_IOT_FIELDS = ['dataValue', 'dataValueName', 'dataTime', 'dataStatus', 'invalid', 'extendSetting'];

// 详情结构保留配置字段，实时字段通过 getter 始终读取全局池。
export const bindEquipmentInfoData = (data: any, inheritedObjectId: string) => {
    if (Array.isArray(data)) {
        data.forEach(item => bindEquipmentInfoData(item, inheritedObjectId));
        return data;
    }
    if (!data || typeof data !== 'object') return data;

    let objectId = data.objectId || inheritedObjectId;
    if (!data.infoCode && data.id && (data.classCode || data.localName || data.objectLocalName)) {
        objectId = data.id;
    }
    if (objectId && data.infoCode && !isRiskEventInfoType(data.infoCodeType)) {
        const { infoCode } = data;
        const getInfoData = () => (!data.infoCodeType || isIotInfoType(data.infoCodeType) ? getIotData(objectId, infoCode) : getCustomInfo(objectId, data.infoCodeType, infoCode));
        EQUIPMENT_IOT_FIELDS.forEach(key => {
            Object.defineProperty(data, key, {
                configurable: true,
                enumerable: true,
                get: () => getInfoData()?.[key]
            });
        });
    }

    Object.entries(data).forEach(([key, value]) => {
        if (!EQUIPMENT_IOT_FIELDS.includes(key) && value && typeof value === 'object') {
            bindEquipmentInfoData(value, objectId);
        }
    });
    return data;
};

// extraInfo 的状态键没有标准信息点对象，需要按键名映射到池中的 infoCode。
const bindEquipmentStateInfo = (stateInfo: Record<string, any>, objectId: string, classCode: string) => {
    const result = stateInfo || {};
    const stateInfoCodes = new Set([...Object.keys(result), ...EQSTATUS]);
    stateInfoCodes.forEach(infoCode => {
        if (!EQSTATUS.includes(infoCode) && result[infoCode] !== null && typeof result[infoCode] === 'object') return;
        Object.defineProperty(result, infoCode, {
            configurable: true,
            enumerable: true,
            get: () => {
                const dockInfoCode = infoCode === 'rcRunStatus' && !HASRCRUNSTATUS().includes(classCode) ? 'runStatus' : infoCode;
                const dataValue = getIotData(objectId, dockInfoCode)?.dataValue;
                return infoCode === 'rcRunStatus' && (dataValue === null || dataValue === undefined || dataValue === '') ? getIotData(objectId, 'runStatus')?.dataValue : dataValue;
            },
            // 兼容状态计算中的历史赋值，实时值仍以池中数据为准。
            set: () => {}
        });
    });
    return result;
};
export const getFanAndWaterValveByCoolingTowerId = (id: any, systemId: string, callback: { (arr1: any[], arr2: any[]): void; (arg0: any[], arg1: any[]): void }) => {
    let fanListArr: any[] = [],
        waterValveListArr: any[] = [];
    if (isEdge()) {
        loadFanAndWaterValveByCoolingTowerIdWithHandling({ coolingTowerId: id, systemId: systemId }).then((res: any) => {
            if (res.code === SUCCESSCODE) {
                res.data.forEach((item: { classCode: string; children: never[] }) => {
                    if (item.classCode === 'ACCCOF') {
                        fanListArr = [];
                        fanListArr = setFanOrWater(item);
                    }

                    if (item.classCode === 'ACVVEO') {
                        waterValveListArr = [];
                        waterValveListArr = setFanOrWater(item);
                    }
                });
                callback(fanListArr, waterValveListArr);
            }
        });
    }
};
const setFanOrWater = (item: any) => {
    const arr: any[] = [];
    item.children.forEach((val: any) => {
        const infoCodes: any[] = [];
        for (const key in val) {
            if (Object.prototype.hasOwnProperty.call(val, key)) {
                const element = val[key];
                if (element?.infoCode) {
                    infoCodes.push(element);
                }
            }
        }
        arr.push({
            infoCodes: infoCodes.map(infoCodeMap),
            id: val.id,
            name: val.localName,
            classCode: val.classCode,
            states: [],
            stateInfoCode: {
                isAlarm: val.isAlarm
            }
        });
    });
    arr.forEach(fan => {
        const obj: any = {};
        fan.infoCodes.forEach((val: { infoCode: string | number; dataValue: any }) => {
            obj[val.infoCode] = val.dataValue;
        });
        fan.stateInfoCode = structuredClone({ ...fan.stateInfoCode, ...obj });
        bindEquipmentInfoData(fan.infoCodes, fan.id);
        fan.stateInfoCode = bindEquipmentStateInfo(fan.stateInfoCode, fan.id, fan.classCode);
    });
    return arr;
};
export const useEquipment = (props: any) => {
    const equipmentNode: Ref<any | EquipmentNodes> = ref({});
    const systemId = inject<Ref<string>>('systemId', ref(''));
    const showType = inject<Ref<string>>('showType', ref(''));
    const show = ref(false);
    const manualAutoSet = computed(() => equipmentNode.value.stateInfoCode?.manualAutoStatus === '1');
    const fanList = ref<FanList[]>([]);
    const waterValveList = ref<FanList[]>([]);
    const loadingService = ref();
    const loading = ref(true);
    const loadingAbnormal = ref(true);
    const curAbnormalUpdateTime = ref('');
    const showRunSet = ref(false);
    const showRunInfo = ref(false);
    const showBasicInfo = ref(false);
    const expireTime = ref<string>();
    const pump = ref<IOTObject[]>([]);
    const pumpName = ref<string>('');
    const abnormalEventList = ref<any>([]);
    const timer = ref<any>(null);
    const timer1 = ref<any>(null);
    const tagsValue = ref<any>({});
    const state = ref(-1);
    const getEquipmentNode = (status: boolean) => {
        if (status) {
            loading.value = true;
            loadingService.value = MLoading.service({
                target: '.equipment-drawer .m-drawer-container-content',
                fullscreen: false,
                duration: 30000,
                lottieName: 'ball',
                background: '#fff',
                loadTextOptions: {
                    text: i18n.global.t('common.loading'),
                    style: {}
                },
                loadIconStyle: {
                    width: '100px',
                    height: '100px'
                }
            });
        }
        // eslint-disable-next-line @typescript-eslint/no-shadow
        //Eq6101122010170a9427b583431c84c3b5ac36dba443
        getSystemRunningConditionInfo(props.id, systemId.value, data => {
            equipmentNode.value.Iot = {} as any;
            equipmentNode.value.IotTwo = {} as any;
            equipmentNode.value.states = [];
            equipmentNode.value = { ...equipmentNode.value, ...props };
            const baseInfoCode = data.allInfoCode?.find((g: any) => g.groupName === i18n.global.t('meos_control_web.technical_parameters'));
            const runInfoCode = data.allInfoCode?.find((g: any) => g.groupName === i18n.global.t('meos_control_web.operating_parameters'));
            if (baseInfoCode) {
                showBasicInfo.value = true;
                equipmentNode.value.IotTwo.basicInfoCode = baseInfoCode;
            }
            if (runInfoCode) {
                showRunInfo.value = true;
                equipmentNode.value.IotTwo.runInfoCode = runInfoCode;
            }
            if (data.controlInfoCode?.length) {
                showRunSet.value = true;
                setInfoCode(equipmentNode.value.Iot, data.controlInfoCode?.[0] || {}, 'runSetName', 'runSet');
            }
            const arr: IOTObject[] = data.homeInfoCode || [];
            equipmentNode.value.Iot.homeInfos = structuredClone(arr.map(infoCodeMap));
            bindEquipmentInfoData(equipmentNode.value.Iot, props.id);
            bindEquipmentInfoData(equipmentNode.value.IotTwo, props.id);
            equipmentNode.value.stateInfoCode = bindEquipmentStateInfo(structuredClone(data.extraInfo || {}), props.id, props.classCode);
            loadingService.value.destroy();
            loading.value = false;
        });
    };
    //异常列表
    const getSingleAbnormalEventList = () => {
        loadSingleAbnormalEventListWithHandling({ objectId: props.id, systemId: systemId.value, systemClassCode: 'ACCC' }).then((res: any) => {
            loadingAbnormal.value = true;
            if (res.code === SUCCESSCODE) {
                if (res.data?.length) {
                    abnormalEventList.value = res.data;
                    state.value = 1;
                    loadingAbnormal.value = false;
                } else {
                    abnormalEventList.value = [];
                    state.value = 0;
                    loadingAbnormal.value = false;
                }
                curAbnormalUpdateTime.value = dayjs().format('YYYY-MM-DD HH:mm');
            } else {
                abnormalEventList.value = [];
                state.value = 0;
                loadingAbnormal.value = false;
            }
        });
    };
    const getTags = () => {
        getObjectTag({ objectId: props.id }).then(res => {
            if (res.code === SUCCESSCODE) {
                tagsValue.value = res.data;
            }
        });
    };
    const init = () => {
        show.value = true;
        nextTick(() => {
            const header: any = document.querySelector('.layout-header.fcb');
            if (header) {
                header.style.zIndex = useZIndex().nextZIndex();
            }
        });
        if (props.classCode === 'ACOTU') {
            getFanAndWaterValveByCoolingTowerId(props.id, systemId.value, (arr1: any[], arr2: any[]) => {
                fanList.value = arr1;
                waterValveList.value = arr2;
            });
        }
        if (props.classCode === 'ACCCOP' || props.classCode === 'ACCCCP') {
            loadPumpGroupByWaterPumpWithHandling({ systemId: systemId.value, objectId: props.id }).then((res: any) => {
                if (res.code === SUCCESSCODE && res.data) {
                    pumpName.value = res.data.groupName;
                    pump.value = bindEquipmentInfoData(res.data, props.id);
                }
            });
        }
        // isEdge()==true边缘端 false云端
        // 监听数据响应
        // dispatcher.isEdge = true;
        getEquipmentNode(true);
        getSingleAbnormalEventList();
        getTags();
        if (isEdge()) {
            getRunMode(props.id, systemId.value, (type, time) => {
                expireTime.value = time;
            });
            edgeTimerPolling();
        } else {
            cloudTimerPolling();
        }
    };
    const edgeTimerPolling = () => {
        clearInterval(timer.value);
        timer.value = setInterval(() => {
            getSingleAbnormalEventList();
        }, 60000);
    };
    const cloudTimerPolling = () => {
        clearInterval(timer1.value);
        timer1.value = setInterval(() => {
            getSingleAbnormalEventList();
            getEquipmentNode(false);
        }, 60000);
    };
    onMounted(() => {
        init();
    });
    onUnmounted(() => {
        clearInterval(timer.value);
        timer.value = null;
        clearInterval(timer1.value);
        timer1.value = null;
    });
    watch(
        () => props.id,
        () => {
            init();
        }
    );
    // watch(abnormalListData, () => {
    //     clearInterval(timer);
    //     getAbnormalEventList();
    //     timerInfo();
    // });
    return {
        show,
        systemId,
        manualAutoSet,
        fanList,
        waterValveList,
        equipmentNode,
        loading,
        showRunSet,
        showBasicInfo,
        showRunInfo,
        expireTime,
        showType,
        pumpName,
        pump,
        abnormalEventList,
        loadingAbnormal,
        state,
        tagsValue,
        curAbnormalUpdateTime
    };
};

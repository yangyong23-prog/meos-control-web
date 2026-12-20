import { SUCCESSCODE } from '@/utils/globalVariables';
import { setTime, setActualData, setSettingData, setObj, StrategyEnum } from './hookUtils';
import i18n from '@/localization';
import dataDockHandling from '@/hooks/dataDockHandling';
import DockSingleton from '@/hooks/responsiveDock';

export default () => {
    const { loadRunningStrategyWithHandling } = dataDockHandling();
    const { getIotData } = DockSingleton.getInstance();
    const systemId = inject('systemId', ref(''));
    const listFixedTimeStrategyListStructure = ref([]);
    const listFixedTimeStrategyList = computed(() => {
        return listFixedTimeStrategyListStructure.value.map(item => {
            const enableCtrlData = getIotData(item.id, 'enableCtrl');
            const runStatus = enableCtrlData.dataValue == null || enableCtrlData.dataValue === '' ? null : `${enableCtrlData.dataValue}` === '1';
            return {
                ...item,
                infoCodes: item.infoCodes.map(info => {
                    if (info.infoCode === 'enableCtrl') {
                        return { ...info, dataValue: enableCtrlData.dataValue };
                    }
                    const settingData = getIotData(item.id, info.infoCode);
                    const actualData = getIotData(item.id, info.infoCode?.replace(/Set$/, ''));
                    return {
                        ...info,
                        dataValue: runStatus ? setSettingData({ settingValue: settingData.dataValue }) || null : null,
                        actualValue: runStatus ? setActualData({ actualValue: actualData.dataValue }) || null : null,
                        dataTime: setTime(settingData.dataTime),
                        runStatus
                    };
                })
            };
        });
    });
    const listFixedTimeStrategyListLoading = ref(true);
    const getListFixedTimeStrategy = (hasError = true) => {
        loadRunningStrategyWithHandling(systemId.value, '', hasError)
            .then(res => {
                if (res.code === SUCCESSCODE) {
                    listFixedTimeStrategyListStructure.value = res.data.map(item => {
                        const { fieldNameAndRunningType, startDateTime, closeDateTime, runningPlan } = setObj(item);
                        const data = {
                            id: item.objectId,
                            name: item.objectLocalName,
                            infoCodes: [],
                            // 运行策略只保留结构，设定值和实际值统一从池中读取。
                            runningPlan: {
                                ...runningPlan,
                                branchDetaSet: runningPlan.branchDetaSet
                                    ? {
                                          ...runningPlan.branchDetaSet,
                                          actualValue: undefined,
                                          settingValue: undefined
                                      }
                                    : runningPlan.branchDetaSet
                            }
                        };
                        data.infoCodes.push({
                            isStrategy: true,
                            infoCode: 'enableCtrl',
                            dataSource: [
                                { code: '0', name: i18n.global.t('meos_control_web.off') },
                                { code: '1', name: i18n.global.t('common.operation') }
                            ],
                            runStatus: true,
                            name: i18n.global.t('meos_control_web.pump_group_switch_set'),
                            messageBoxTitle: item.objectLocalName,
                            paramsSetName: StrategyEnum[runningPlan.branchDetaSetType],
                            options: [
                                { id: 'self_problem', name: i18n.global.t('meos_control_web.system_reason_chilled_water_flow_long_term_adjust') },
                                { id: 'temp_adjustment', name: i18n.global.t('meos_control_web.temporary_chilled_water_flow_adjustment') },
                                { id: 'OTHER', name: i18n.global.t('meos_control_web.others') }
                            ],
                            isAi: fieldNameAndRunningType.openClose === 1,
                            components: ['Reason'],
                            objectId: item.objectId,
                            unit: runningPlan.branchDetaSetUnit,
                            strategyPlan: ['enableCtrl', 'adjustmentReasonType', 'adjustmentReasonDetail'],
                            extend: i18n.global.t('meos_control_web.open_close_time', { startDateTime: startDateTime, closeDateTime: closeDateTime }),
                            openCloseTimes: item.openCloseTimes || []
                        });
                        data.infoCodes.push({
                            isStrategy: true,
                            infoCode: runningPlan.branchDetaSetType,
                            name: StrategyEnum[runningPlan.branchDetaSetType],
                            unit: runningPlan.branchDetaSetUnit,
                            options: [
                                { id: 'self_problem', name: i18n.global.t('meos_control_web.system_reason_chilled_water_flow_long_term_adjust') },
                                { id: 'temp_adjustment', name: i18n.global.t('meos_control_web.temporary_chilled_water_flow_adjustment') },
                                { id: 'OTHER', name: i18n.global.t('meos_control_web.others') }
                            ],
                            isAi: fieldNameAndRunningType.branchDetaSet === 1,
                            components: ['ParamsSet', 'EndTime', 'Reason'],
                            objectId: item.objectId,
                            strategyPlan: ['adjustmentReasonType', 'adjustmentReasonDetail', runningPlan.branchDetaSetType]
                        });
                        return data;
                    });
                    listFixedTimeStrategyListLoading.value = false;
                }
            })
            .catch(() => {
                listFixedTimeStrategyListStructure.value = [];
            });
    };

    return {
        listFixedTimeStrategyList,
        listFixedTimeStrategyListLoading,
        getListFixedTimeStrategy
    };
};

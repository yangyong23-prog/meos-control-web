import { listAccRuntimeClass } from '@/apis/systemDiagram';
import { computed, inject, ref } from 'vue';
import { infoCodeMap } from '@/views/ACoperationMonitoring/use-utils';
import { MLoading } from 'meri-plus';
import baseStore from '@/store/baseStore';
import i18n from '@/localization';
import dataDockHandling from '@/hooks/dataDockHandling';
import DockSingleton from '@/hooks/responsiveDock';

const SETTING_INFO_IOT_KEYS = ['dataValue', 'dataValueName', 'dataTime', 'dataStatus', 'invalid', 'extendSetting'];

export default isStation => {
    const { loadInfoCodeConfigByObjectIdsWithHandling, loadPumpGroupStrategyWithHandling } = dataDockHandling();
    const { getIotData } = DockSingleton.getInstance();
    const systemId = inject('systemId', ref(''));
    const selectedSystemObj = inject('selectedSystemObj');
    const isLoading = ref(true);
    let loadingInstance = null;

    const openLoading = () => {
        isLoading.value = true;
        if (!loadingInstance) {
            loadingInstance = MLoading.service({
                target: '.m-drawer-container-content,.draw_fixed',
                fullscreen: false,
                duration: 30000,
                lottieName: 'ball',
                loadIconStyle: {
                    width: '100px',
                    height: '100px'
                }
            });
        }
    };

    const closeLoading = () => {
        nextTick(() => {
            isLoading.value = false;
            if (loadingInstance) {
                loadingInstance.destroy();
                loadingInstance = null;
            }
        });
    };
    const settingInfoStructure = ref([]);
    const settingInfo = computed(() => {
        return settingInfoStructure.value.map(item => {
            const iotData = getIotData(item.objectId || systemId.value, item.infoCode);
            const iotFields = Object.fromEntries(SETTING_INFO_IOT_KEYS.map(key => [key, iotData[key]]));
            return { ...item, ...iotFields };
        });
    });
    const pumpSetArrStructure = ref([]);
    const pumpSetArr = computed(() => {
        return pumpSetArrStructure.value.map(item => {
            const { runningPlan } = item;
            const setInfoCode = runningPlan?.branchDetaSetType;
            const branchDetaSet = runningPlan?.branchDetaSet;
            // 结构中不保留接口实时值，映射不完整时也不回退到原始响应。
            const structureItem = {
                ...item,
                runningPlan: runningPlan
                    ? {
                          ...runningPlan,
                          branchDetaSet: branchDetaSet
                              ? {
                                    ...branchDetaSet,
                                    actualValue: undefined,
                                    settingValue: undefined
                                }
                              : branchDetaSet
                      }
                    : runningPlan
            };
            if (!item.objectId || !setInfoCode || !branchDetaSet) return structureItem;

            const actualInfoCode = setInfoCode.replace(/Set$/, '');
            return {
                ...structureItem,
                runningPlan: {
                    ...structureItem.runningPlan,
                    branchDetaSet: {
                        ...structureItem.runningPlan.branchDetaSet,
                        actualValue: getIotData(item.objectId, actualInfoCode)?.dataValue,
                        settingValue: getIotData(item.objectId, setInfoCode)?.dataValue
                    }
                }
            };
        });
    });
    const automaticResetArr = ref([]);
    const autoSetRadioList = ref([
        {
            code: 0,
            name: i18n.global.t('meos_control_web.manual1')
        },
        {
            code: 1,
            name: i18n.global.t('meos_control_web.auto')
        }
    ]);
    const querySettingInfoCodeConfigByObjectIds = () => {
        openLoading();
        settingInfoStructure.value = [];
        loadInfoCodeConfigByObjectIdsWithHandling({
            objectIds: [systemId.value],
            systemId: systemId.value
        })
            .then(res => {
                let arr = res.data[systemId.value].controlInfoCode?.[0]?.infoCodes || [];
                arr.forEach(val => {
                    val.components = ['ParamsSet'];
                    if (val.infoCode === 'coolWaterReturnTempSet') {
                        val.options = [
                            {
                                id: '01',
                                name: i18n.global.t('meos_control_web.optimized_setpoint_long_term_adjustment_parentheses')
                            },
                            {
                                id: '02',
                                name: i18n.global.t('meos_control_web.temporary_cooling_tower_heat_dissipation_adjustment')
                            },
                            {
                                id: 'OTHER',
                                name: i18n.global.t('meos_control_web.others')
                            }
                        ];
                        val.components?.push('Reason');
                    } else if (val.infoCode === 'coolWaterDetaTempSet') {
                        val.options = [
                            {
                                id: '01',
                                name: i18n.global.t('meos_control_web.optimized_setpoint_long_term_adjustment_parentheses')
                            },
                            {
                                id: '03',
                                name: i18n.global.t('meos_control_web.temporary_cooling_water_flow_adjustment')
                            },
                            {
                                id: 'OTHER',
                                name: i18n.global.t('meos_control_web.others')
                            }
                        ];
                        val.components?.push('Reason');
                    }
                });
                arr = arr.map(infoCodeMap).map(item => {
                    SETTING_INFO_IOT_KEYS.forEach(key => delete item[key]);
                    return item;
                });
                settingInfoStructure.value = arr;
                closeLoading();
            })
            .catch(() => {
                closeLoading();
            });
    };
    const listPumpGroupStrategyFun = () => {
        pumpSetArrStructure.value = [];
        loadPumpGroupStrategyWithHandling({ objectIds: [systemId.value], systemId: systemId.value, systemType: 'ACCC' })
            .then(res => {
                pumpSetArrStructure.value = res.data || [];
                closeLoading();
            })
            .catch(() => {
                closeLoading();
            });
    };
    const listAccRuntimeClassFun = () => {
        automaticResetArr.value = [];
        listAccRuntimeClass({ projectId: baseStore().projectId, systemId: systemId.value, systemClassCode: selectedSystemObj.value.classCode })
            .then(res => {
                automaticResetArr.value = res.data || [];
                closeLoading();
            })
            .catch(() => {
                closeLoading();
            });
    };
    provide('querySettingInfoCodeConfigByObjectIds', querySettingInfoCodeConfigByObjectIds);
    provide('listPumpGroupStrategyFun', listPumpGroupStrategyFun);
    provide('listAccRuntimeClassFun', listAccRuntimeClassFun);
    provide('autoSetRadioList', autoSetRadioList);
    provide('isStation', isStation);
    provide('openLoading', openLoading);
    provide('closeLoading', closeLoading);
    provide('settingInfo', settingInfo);
    provide('pumpSetArr', pumpSetArr);
    return {
        openLoading,
        closeLoading,
        querySettingInfoCodeConfigByObjectIds,
        listPumpGroupStrategyFun,
        settingInfo,
        pumpSetArr,
        listAccRuntimeClassFun,
        automaticResetArr
    };
};

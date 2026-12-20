import { getAllCustomConfigObjects } from '@/apis/DemandManagementHomeNew';
import { SUCCESSCODE } from '@/utils/globalVariables';
import { customConfigInstancesInjectKey } from '../constant/injectKey';
import { buildingColumns, floorColumns, spaceColumns } from '../constant/queryModelColumn';
import emitter from '@/utils/bus';

/**
 * 特殊配置实例数据
 * 非空调页右侧「特殊配置」tab（useRightConfigList）消费其中的 customConfigInstances
 */
export default (activeId, templateType, { pastDateString }) => {
    // 特殊配置的对象
    const customConfigInstances = ref([]);

    const queryCustomConfigIds = async (type, id, date) => {
        const res = await getAllCustomConfigObjects({
            templateType: type,
            templateTag: id,
            instanceTypeAndWithColumns: { BUILDING: buildingColumns, FLOOR: floorColumns, SPACE: spaceColumns },
            ...(date ? { date } : {})
        });
        const { code, data } = res || {};
        if (code === SUCCESSCODE && data) {
            customConfigInstances.value = data;
        }
        return res;
    };

    watch(
        [() => templateType.value, () => activeId.value, () => pastDateString?.value],
        ([curType, curId, curDate], [preType, preId]) => {
            if (curType && curId) {
                // 切换模板类型时，若tab选中的tag相同且不为空，则不重新请求数据，解决模板请求不存在的问题
                if (curType !== preType && curId === preId) {
                    return;
                }
                // 空调页右侧为运行标准，不消费特殊配置
                if (templateType.value === 'AIRCONDITIONING') {
                    return;
                }
                queryCustomConfigIds(curType, curId, curDate);
            }
        },
        {
            immediate: true
        }
    );

    emitter.off('updateCustomConfigAndReference');
    emitter.on('updateCustomConfigAndReference', async () => {
        await queryCustomConfigIds(templateType.value, activeId.value);
    });

    provide(customConfigInstancesInjectKey, customConfigInstances);

    onUnmounted(() => {
        customConfigInstances.value = null;
        emitter.off('updateCustomConfigAndReference');
    });
};

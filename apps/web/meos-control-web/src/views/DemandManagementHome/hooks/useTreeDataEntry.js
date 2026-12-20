import useTreeData from './useTreeData';
import useSpecialConfigData from './useSpecialConfigData';
import { useRoute } from 'vue-router';
import { routeParamsTypeToDemandTypeMap } from '../constant/config';

export default (activeId, templateType, { clickMapObj, hideLeftBlackList, hideLeftShieldList, pastDateString }) => {
    const route = useRoute();

    const routeParamsType = computed(() => {
        return route.params.type;
    });

    const routeType = routeParamsTypeToDemandTypeMap[routeParamsType.value];

    // 特殊配置实例数据（非空调页右侧「特殊配置」tab 消费）
    useSpecialConfigData(activeId, templateType, { pastDateString });

    return useTreeData(activeId, templateType, { clickMapObj, hideLeftBlackList, hideLeftShieldList, routeType, pastDateString });
};

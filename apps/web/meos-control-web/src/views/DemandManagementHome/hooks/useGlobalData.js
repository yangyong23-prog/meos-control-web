// 全局数据hook
import { ref } from 'vue';
import { useRoute } from 'vue-router';
import { templateDemandTypeInjectKey, showModuleInfoInjectKey, rightConfigExpandDisabledTxtInjectKey, rightConfigExpandInjectKey } from '../constant/injectKey';
import { routeParamsTypeToDemandTypeMap, isHideLeftFooter, isHideLeftMenus, isHideLeftBlackList, isHideLeftShieldList, isRightConfigExpandEnable } from '../constant/config';

/* 模板管理-右侧按钮 */

// 是否禁用右侧header按钮
export const isDisableRightHeaderBtnsKey = Symbol('isDisableRightHeaderBtnsKey');

export default () => {
    const route = useRoute();

    const routeParamsType = computed(() => {
        return route.params.type;
    });

    const templateDemandType = ref();
    const hideLeftFooter = ref(false);
    const hideLeftMenus = ref(false);
    const hideLeftBlackList = ref(false);
    const hideLeftShieldList = ref(false);
    const rightConfigExpandEnable = ref(false);

    const showModuleInfo = ref(false);

    const rightConfigExpand = ref(true);
    const rightConfigExpandDisabledTxt = ref('');

    watchEffect(() => {
        const res = routeParamsTypeToDemandTypeMap[routeParamsType.value];
        if (res) {
            templateDemandType.value = res;
            hideLeftFooter.value = isHideLeftFooter(res);
            hideLeftMenus.value = isHideLeftMenus(res);
            hideLeftBlackList.value = isHideLeftBlackList(res);
            hideLeftShieldList.value = isHideLeftShieldList(res);
            rightConfigExpandEnable.value = isRightConfigExpandEnable(res);
        }
    });

    const showShieldListModal = ref(false);

    const showBlackListModal = ref(false);

    const isDisableRightHeaderBtns = ref(false);

    // 复制模板弹窗
    const showCopyModal = ref(false);

    provide(isDisableRightHeaderBtnsKey, isDisableRightHeaderBtns);

    provide(templateDemandTypeInjectKey, templateDemandType);
    provide(showModuleInfoInjectKey, showModuleInfo);
    provide(rightConfigExpandDisabledTxtInjectKey, rightConfigExpandDisabledTxt);
    provide(rightConfigExpandInjectKey, rightConfigExpand);

    return {
        templateDemandType,
        hideLeftFooter,
        hideLeftMenus,
        hideLeftBlackList,
        hideLeftShieldList,
        rightConfigExpandEnable,
        rightConfigExpandDisabledTxt,
        rightConfigExpand,
        showShieldListModal,
        showBlackListModal,
        showCopyModal,
        isDisableRightHeaderBtns
    };
};

import http from '@/utils/http';
import { INTERFACE_PREFIX_MEOS } from '@/config';

/**
 * 照明需求-空间下回路反馈调节配置是否重复校验
 */
export const checkLoopFeedbackConfigs = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/lighting/check/feedbackConfig', params);
};

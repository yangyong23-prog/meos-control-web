import http from '@/utils/http';
import { INTERFACE_PREFIX_MEOS } from '@/config';
/**
 * @description: 设备统计
 * @param {} params
 * @return {*}
 */
export const equipmentStatistics = (params, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/security/equipment/statistics', params, { signal });
};

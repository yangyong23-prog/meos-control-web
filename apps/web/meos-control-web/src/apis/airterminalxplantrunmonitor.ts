import http from '@/utils/http';
import { INTERFACE_PREFIX_MEOS, INTERFACE_PREFIX_MEOS_DTP } from '@/config';
// const INTERFACE_PREFIX_MEOS = '/meos-control-server-edge';

/**
 * @description: 手自动
 * @param {} params
 * @return {*}
 */
export const changeManualAutoStatusByObjectId = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS_DTP + '/running-monitor/changeManualAutoStatusByObjectId', params);
};
/**
 * @description: 单设备-手自动模式修改到期时间
 * @param {} params
 * @return {*}
 */
export const changeManualExpireTimeByObjectId = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS_DTP + '/running-monitor/changeManualExpireTimeByObjectId', params);
};
/**
 * @description: 测弹窗标签tags
 * @param {} params
 * @return {*}
 */
export const getObjectTag = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/airTerminal/getObjectTag', params);
};

/**
 * @description: 查询-信息点配置-按对象
 * @param {} params
 * @return {*}
 */
export const listInfoCodeConfigsByObject = (params: any, config: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/equipment/infoCodeConfig/listInfoCodeConfigsByObject', params, config);
};
/**
 * @description: 操作-单点/批量控制
 * @param {} params
 * @return {*}
 */
export const batchSetOperatingParameters = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS_DTP + '/running-monitor/batchSetOperatingParameters', params);
};
/**
 * @description: 操作-解除干预
 * @param {} params
 * @return {*}
 */
export const releaseIntervention = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS_DTP + '/running-monitor/releaseIntervention', params);
};
/**
 * @description: 操作-环境品质关联传感器
 * @param {} params
 * @return {*}
 */
export const listSensorByServiceSpace = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/commonSpace/listSensorByServiceSpace', params);
};

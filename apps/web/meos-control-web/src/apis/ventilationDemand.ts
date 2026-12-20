import http from '@/utils/http';
import useStore from '@/store';
import { INTERFACE_PREFIX_MEOS } from '@/config';

/**
 * 获取模板
 * @param params
 * @returns
 */
export const listTemplate = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/template/listTemplate', params);
};
/**
 * 模板编辑
 * @param params
 * @returns
 */
export const editTemplate = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/template/editTemplate', params);
};
/**
 * 模板删除
 * @param params
 * @returns
 */
export const delTemplate = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/template/delTemplate', params);
};
/**
 * 日期配置
 * @param params
 * @returns
 */
export const checkExistsDateSettingInFuture = (params: any) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/template/checkExistsDateSettingInFuture', params);
};

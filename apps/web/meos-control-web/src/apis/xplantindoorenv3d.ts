import http from '@/utils/http';
import { INTERFACE_PREFIX_MEOS } from '@/config';

/**
 * 获取建筑信息
 * @param params
 * @returns
 */
export const getListTreeBuildingFloorSpace = (params: any, signal: any) => http.post(INTERFACE_PREFIX_MEOS + '/instance/treeBuildingFloorSpace', params, { signal });

/**
 * 获取空间
 * @param params
 * @returns
 */
export const getListSpaces = (params: { isFilterInfoCodeTdb: boolean } = { isFilterInfoCodeTdb: true }, signal?: any) =>
    http.post(INTERFACE_PREFIX_MEOS + '/instance/listSpaces', params, { signal });

/**
 * 查询-异常空间详情数据
 * @param params
 * @returns
 */
export const getQuerySpaceDemandInfo = (params: { instanceId: string; instanceType: string }) => http.post(INTERFACE_PREFIX_MEOS + '/air-terminal/querySpaceDemandInfo', params);

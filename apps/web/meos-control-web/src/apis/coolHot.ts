import { HttpResponse } from '@/types/common';
import http from '@/utils/http';
import { INTERFACE_PREFIX_MEOS, INTERFACE_PREFIX_MEOS_DTP } from '@/config';

/**
 * @description: 修改系统的运行模式
 * @param {} params
 * @return {*}
 */
export const changeSystemRunningModel = (params: {
    systemId: string;
    expireTime: string;
    model: string | number;
    operateType: string;
    contentInfo: string;
}): HttpResponse<{
    data: boolean;
    code: string;
}> => http.post(INTERFACE_PREFIX_MEOS_DTP + '/cold-heat/changeSystemRunningModel', params);

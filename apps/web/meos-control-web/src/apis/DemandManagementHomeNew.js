import http from '@/utils/http';
import { INTERFACE_PREFIX_MEOS } from '@/config';

// 查询项目下所有自定义配置实例对象
export const getAllCustomConfigObjects = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/listCustomizedConfigInstance', postData, {
        signal
    });
};

// 查询-建筑楼层空间树
export const getTreeBuildingFloorSpace = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/treeBuildingFloorSpace', postData, {
        signal
    });
};

// 查询-自定义配置实例接口
export const listConfigGroups = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/config/listConfigGroups', postData, { signal });
};

// 查询-左侧配置分组
export const listConfigGroupsNew = (postData, config) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/config/listConfigGroups', postData, config);
};

// 查询-右侧配置详情
export const listConfigsByInstanceNew = (postData, config) => http.post(`${INTERFACE_PREFIX_MEOS}/demand/config/listConfigsByInstance`, postData, config);

// 查询-查询黑名单规则
export const getBlacklist = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/blacklist/query', postData, {
        signal
    });
};

// 查询-新增根据规则查询黑名单空间ID接口
export const getListSpaceIdsByRule = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/blacklist/listSpaceIdsByRule', postData, {
        signal
    });
};

// 查询-新增根据规则查询黑名单空间ID接口
export const addRules = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/blacklist/addRules', postData, {
        signal
    });
};

// 查询-新增根据规则查询黑名单空间ID接口
export const treeSpaceRoomFuncTypes = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/treeSpaceRoomFuncTypes', postData, {
        signal
    });
};
// 查询-需求管理空间功能类型树
export const getTreeSpaceRoomFuncTypes = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/treeSpaceRoomFuncTypes', postData, {
        signal
    });
};

// 查询-需求管理空间功能类型树
export const getTreeSpaceRoomFuncTypesNew = (postData, config) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/treeSpaceRoomFuncTypes', postData, config);
};

// 查询-特殊配置名称
export const checkConfigGroupNameExists = (postData, signal) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/demand/checkConfigGroupNameExists', postData, {
        signal
    });
};

export const getLightLoopConfigResults = (postData, config) => {
    return http.post(INTERFACE_PREFIX_MEOS + '/lighting/listCircuitConfigResults', postData, config);
};

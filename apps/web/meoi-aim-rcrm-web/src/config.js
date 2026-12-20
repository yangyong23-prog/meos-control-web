export const INTERFACE_PREFIX_BDTP_FILE =
    window.proxy?.meosEnv?.INTERFACE_PREFIX_BDTP_FILE ||
    window.meosEnv?.INTERFACE_PREFIX_BDTP_FILE ||
    window.proxy?.apmCommonEnv?.INTERFACE_PREFIX_BDTP_FILE ||
    window.apmCommonEnv?.INTERFACE_PREFIX_BDTP_FILE; // aim 后端服务

export const INTERFACE_PREFIX_MEOS =
    window.proxy?.meosEnv?.INTERFACE_PREFIX_MEOS ||
    window.meosEnv?.INTERFACE_PREFIX_MEOS ||
    window.proxy?.apmCommonEnv?.INTERFACE_PREFIX_MEOS ||
    window.apmCommonEnv?.INTERFACE_PREFIX_MEOS; // moes 后端服务

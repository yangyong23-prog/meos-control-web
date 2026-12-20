const isDev = import.meta.env.MODE === 'development';
const proxyHit = '/proxy-api'; // 代理命中前嘴
const wssProxyHit = '/proxy-wss'; // wss代理命中前缀

// 不需要代理的url
const notNeedProxyUrl = [];

/**
 *
 * @param {*} nameSpace  命名空间
 * @param {*} nameSpaceSpare  备用命名空间
 * @param {*} serverCode  服务编码
 */
const getInterfacePrefix = (...params) => {
    if (params.length === 0) {
        console.error('getInterfacePrefix 参数不能为空');
        return '';
    }
    let urlPerfix = '';
    if (params.length === 1) {
        const serverCode = params[0];
        urlPerfix = window.proxy?.[serverCode] || window[serverCode];
    } else if (params.length === 2) {
        const nameSpace = params[0];
        const serverCode = params[1];
        urlPerfix = window.proxy?.[nameSpace]?.[serverCode] || window[nameSpace]?.[serverCode];
    } else {
        const nameSpace = params[0];
        const nameSpaceSpare = params[1];
        const serverCode = params[2];
        urlPerfix =
            window.proxy?.[nameSpace]?.[serverCode] || window[nameSpace]?.[serverCode] || window.proxy?.[nameSpaceSpare]?.[serverCode] || window[nameSpaceSpare]?.[serverCode];
    }
    // if (isDev && urlPerfix && urlPerfix.includes('edge.com')) {
    //     try {
    //         const urlObj = new URL(urlPerfix);

    //         // 一些URL 不需要代理
    //         if (notNeedProxyUrl.includes(urlObj.origin)) {
    //             return urlPerfix;
    //         }
    //         if (urlObj.protocol === 'wss:') {
    //             urlPerfix = wssProxyHit + urlObj.pathname + urlObj.search;
    //         } else {
    //             urlPerfix = proxyHit + urlObj.pathname + urlObj.search;
    //         }
    //     } catch (e) {
    //         urlPerfix = proxyHit + urlPerfix;
    //     }
    //     urlPerfix = window.location.origin + urlPerfix;
    // }
    return urlPerfix;
};

export const INTERFACE_PREFIX_MEOS = getInterfacePrefix('meosEnv', 'apmCommonEnv', 'INTERFACE_PREFIX_MEOS'); // moes 后端服务

export const INTERFACE_PREFIX_MEOS_DTP = getInterfacePrefix('meosEnv', 'apmCommonEnv', 'INTERFACE_PREFIX_MEOS_DTP'); // 云端bdtp-dtp服务

export const Environment = getInterfacePrefix('meosEnv', 'apmCommonEnv', 'Environment');

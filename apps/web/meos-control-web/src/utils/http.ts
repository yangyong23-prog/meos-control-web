// @ts-ignore
/* eslint-disable no-param-reassign */
/* eslint-disable no-console */
/* eslint-disable camelcase */
import qs from 'qs';
import axios, { CreateAxiosDefaults, AxiosInstance } from 'axios';
import { isEmpty, isNull } from 'lodash';
import { systemInstance, jsonStringServerNames } from '@/utils/persagyTools';
import { HttpResponse } from '@/types/common';
import { closeLoading } from './tools';
import useStore from '@/store';
import { $Message } from 'meri-plus';
import { isEdge } from '@/utils/envUtils';
import { applyPrecisionMarker } from '@/apis/precisionWhitelist';
import iotExpireManager from '@/utils/iotExpireManager';
import { useRoute, useRouter } from 'vue-router';
import i18n, { getRequestLang, DEFAULT_LANG } from '@/localization';
import { INTERFACE_PREFIX_MEOS } from '@/config';
import { isMissingPrefixUrl, missingPrefixKeyOf, isDisabledOnEdgePrefix } from '@/utils/opt/strictPrefix';
import { isReadonlyWriteUrl, isStandardsReadonly, READONLY_MESSAGE } from '@/utils/opt/standardsModeState';
import { isSkippedAbnormalEventUrl } from '@/utils/opt/hideAbnormal';

/** opt W1：同一前缀只提示一次，避免页面轮询刷屏 */
const notifiedMissingPrefix = new Set<string>();

/**
 * opt W1/W2：请求发出前的拦截。返回拒绝原因；不需要拦截时返回 null。
 * - W1：前缀未在 meosEnv 配置（OPT_STRICT_EDGE_PREFIX 打开时）→ 不发请求；
 * - W2：项目已切新运行标准且 OPT_STANDARDS_READONLY 打开 → 配置写接口不发请求（后端 B2 也会拦，这里提前给提示）。
 */
function optBlockReason(url: string, projectId: string): { code: string; message: string; silent?: boolean } | null {
    if (isMissingPrefixUrl(url)) {
        const key = missingPrefixKeyOf(url);
        if (isDisabledOnEdgePrefix(key)) {
            // 服务不在边缘架构内（如 ai-autorun-agent-edge）：静默失败
            return { code: 'OPT_SERVICE_NOT_ON_EDGE', message: `${key} 对应服务不在边缘盒子架构内`, silent: true };
        }
        const message = `主框架未配置接口前缀 ${key}，请求已拦截`;
        // 同一前缀只在第一次提示，之后静默失败，避免轮询刷屏
        const first = !notifiedMissingPrefix.has(key);
        notifiedMissingPrefix.add(key);
        return { code: 'OPT_PREFIX_MISSING', message, silent: !first };
    }
    if (INTERFACE_PREFIX_MEOS && url.startsWith(INTERFACE_PREFIX_MEOS) && isReadonlyWriteUrl(url) && isStandardsReadonly(projectId)) {
        return { code: 'A0403', message: READONLY_MESSAGE };
    }
    return null;
}

const jsonStringArray = jsonStringServerNames([]);
/**
 *  判断请求是否需要 formdata 提交
 * @param url 请求的地址
 */
function diffPost(url: string): boolean {
    // console.log(jsonStringArray, 'jsonStringArray');
    jsonStringArray.push('getProjectByIdService', 'listClimateZoneService');
    return jsonStringArray.some(item => url.includes(item));
}

/**
 * opt B15：主框架登录信息里的姓名，边缘端放在请求头 opt-user-name 里，供运行日志显示操作人
 * （不并入请求参数）
 */
function getOperatorName(): string {
    const { base } = useStore();
    const userInfoStr = systemInstance.queryUser();
    const userInfo = isNull(userInfoStr) ? base.userInfo : JSON.parse(userInfoStr);
    return (userInfo && (userInfo.name || userInfo.userName)) || '';
}

/**
 * 获取需合并到请求头中的参数
 * @returns params
 */
function getMergeReqParams() {
    const { base } = useStore();
    const userInfoStr = systemInstance.queryUser();
    const userInfo = isNull(userInfoStr) ? base.userInfo : JSON.parse(userInfoStr);
    const { pd = '', user_id = '', userId = '', person_id = '', userName = '', userId: userCode = '' } = userInfo;
    const groupCode = base.groupCode || userInfo.groupCode || '';
    const token = base.token || '';

    const { projectId } = base;

    // const nacosCluster = 'meos'
    if (import.meta.env.VITE_DEV_MODE) {
        return {
            user_id: import.meta.env.VITE_DEV_USER,
            userId: import.meta.env.VITE_DEV_USER,
            pd,
            person_id,
            userName,
            userCode,
            groupCode: import.meta.env.VITE_DEV_GROUPCODE,
            'group-code': import.meta.env.VITE_DEV_GROUPCODE,
            token,
            projectId: import.meta.env.VITE_DEV_PROJECTID,
            'project-id': import.meta.env.VITE_DEV_PROJECTID
        };
    }
    return {
        user_id,
        userId,
        pd,
        person_id,
        userName,
        userCode,
        groupCode,
        token,
        projectId,
        ['group-code']: import.meta.env.VITE_DEV_GROUPCODE,
        ['project-id']: import.meta.env.VITE_DEV_PROJECTID
    };
}

/**
 * 错误统一处理
 */
function errHandle(err: any) {
    switch (err.status) {
        case 403:
            $Message.error({
                title: i18n.global.t('meos_control_web.server_rejected_request')
            });
            break;
        case 404:
            $Message.error({
                title: i18n.global.t('meos_control_web.page_or_method_not_found')
            });
            break;
        case 405:
            $Message.error({
                title: i18n.global.t('meos_control_web.request_method_error')
            });
            break;
        case 500:
            $Message.error({
                title: i18n.global.t('meos_control_web.server_internal_error')
            });
            break;
        case 503:
            $Message.error({
                title: i18n.global.t('meos_control_web.server_internal_error')
            });
            break;
        case 504:
            $Message.error({
                title: i18n.global.t('meos_control_web.request_timeout')
            });
            break;
        default:
            $Message.error({
                title: i18n.global.t('meos_control_web.error_try_again_later')
            });
    }
}

const iotInterceptor = (data: any) => {
    if (data?.extra?.expiringIots?.length) {
        data.extra.expiringIots.forEach((iot: any) => {
            iotExpireManager?.addIot(iot, 'API');
        });
    }
};

class Http {
    private config: CreateAxiosDefaults<any>;
    private instance: AxiosInstance;
    public constructor(config: CreateAxiosDefaults) {
        this.config = config;
        this.instance = axios.create(this.config);
        this.init();
    }

    public get<T>(url: string, data: Record<string, any> = {}, config: Record<string, any> = {}): HttpResponse<T> {
        config.params = data;
        return new Promise((resolve, reject) => {
            this.instance.get(url, config).then(
                res => {
                    iotInterceptor(res.data);
                    resolve(res.data);
                },
                err => {
                    reject(err);
                }
            );
        });
    }

    public post<T>(url: string, data: Record<string, any> = {}, config: Record<string, any> = {}): HttpResponse<T> {
        return new Promise((resolve, reject) => {
            this.instance.post(url, data, config).then(
                res => {
                    iotInterceptor(res.data);
                    resolve(res.data);
                },
                err => {
                    reject(err);
                }
            );
        });
    }

    public download(url: string, data: Record<string, any> = {}, config: Record<string, any> = {}): void {
        config.responseType = 'blob';
        this.post(url, data, config);
    }

    // eslint-disable-next-line class-methods-use-this
    public open(url: any): void {
        try {
            // const e: HTMLButtonElement | null = document.querySelector(`#${url?.split('/').pop()}`);
            // if (e) {
            //     e.classList.add('iconfont');
            //     e.classList.add('icon-jiazai');
            //     e.classList.add('auto-loading');
            //     e.disabled = true;
            // }
        } catch (error) {
            console.error(error);
        }
    }

    private init() {
        this.instance.interceptors.request.use(
            (config: any) => {
                applyOptTimeout(config);
                this.open(config.url);
                const needformdata = diffPost(config.url);
                // 公共参数
                const params = getMergeReqParams();
                const blocked = optBlockReason(config.url || '', params.projectId);
                if (!blocked && isSkippedAbnormalEventUrl(config.url || '')) {
                    // opt：OPT_HIDE_ABNORMAL_EVENTS 打开时异常事件查询不发请求，本地返回成功 + 空列表
                    config.autoHandleError = false;
                    config.adapter = () => Promise.resolve({ data: { code: '00000', message: 'success', data: [], total: 0 }, status: 200, statusText: 'OK', headers: {}, config });
                } else if (blocked) {
                    if (blocked.silent) {
                        config.autoHandleError = false;
                    }
                    // 不发请求，本地返回与后端 B2 拦截同形的失败结果（HTTP 200 + code≠00000），
                    // 调用方照常按 code 判断，错误提示由下面的响应拦截器统一弹出
                    config.adapter = () => Promise.resolve({ data: { code: blocked.code, message: blocked.message }, status: 200, statusText: 'OK', headers: {}, config });
                }
                Object.assign(config.headers, {
                    groupCode: params.groupCode,
                    projectId: params.projectId,
                    userId: params.userId,
                    username: params.userName || params.userId,
                    token: params.token,
                    'group-code': params.groupCode,
                    'project-id': params.projectId,
                    'accept-language': getRequestLang(DEFAULT_LANG)
                });

                // opt B15：URL 编码（请求头不能直接放中文）；后端开关 switch.opt.operatorNameLocal 打开后才使用
                if (isEdge()) {
                    const operatorName = getOperatorName();
                    if (operatorName) {
                        config.headers['opt-user-name'] = encodeURIComponent(operatorName);
                    }
                }

                if (!isEdge()) {
                    const { base } = useStore();
                    const { runningMonitorType = '', IPType = '', startTime = '', endTime = '' } = base.headerConfig;
                    Object.assign(config.headers, {
                        runningMonitorType,
                        IPType,
                        IPDataStartTime: startTime,
                        IPDataEndTime: endTime
                    });
                    // 信息点分精度：命中当前模块规则下的接口时打标（见 precisionWhitelist.ts）
                    applyPrecisionMarker(config.url || '', base.precisionCurrentRule, config.headers);
                }

                if (isEdge() && window.location.pathname) {
                    const pathToModelTypeMap = {
                        // lightxplantrunmonitor: 'LIGHT_MONITORING',
                        // 'ac-operation-control': 'AIR_TERMINAL',
                        // 'ventilation-perception': 'VENTILATION',
                        // 'space-security-control': 'SECURITY',
                        // 'kitchen-fumes': 'KITCHEN_RANGE_HOOD'
                    };
                    const path = window.location.pathname;
                    for (const [key, value] of Object.entries(pathToModelTypeMap)) {
                        if (path.includes(key)) {
                            config.headers.modelType = value;
                            break;
                        }
                    }
                }

                // 运维系统需要额外的参数
                if (!isEmpty(config.url) && (config.url as string).includes('EMS_SaaS_Web')) {
                    Object.assign(params, {
                        puser: {
                            loginDevice: 'PC',
                            userId: params.user_id,
                            pd: params.pd
                        }
                    });
                }

                // 合并参数
                if (config.headers.mergeParams !== false) {
                    config.method === 'post'
                        ? (config.data = Object.assign({ projectId: params.projectId }, config.data))
                        : (config.params = Object.assign({ projectId: params.projectId }, config.params));
                }
                // 修改接口请求方式
                if (config.method === 'post' && needformdata) {
                    config.headers['Content-Type'] = 'application/x-www-form-urlencoded';
                    config.data = qs.stringify({ jsonString: JSON.stringify(config.data) });
                }
                return config;
            },
            error => Promise.reject(error)
        );
        this.instance.interceptors.response.use(
            (response: any) => {
                if (response.config?.url) {
                    closeLoading(response.config.url);
                }
                console.log(response.config?.autoHandleError);
                // 配置simple时 返回简单格式 不校验code
                if (response.status === 200 && response.config.simple) {
                    return response;
                }
                if (response.data.code === '00000' || response.data.resultCode === '00000' || response.data.respCode === '00000') {
                    return response;
                }

                let message = response.data.message || response.data.cause || response.data.ResultMsg;
                message = message || i18n.global.t('meos_control_web.server_exception');
                // 是否自动处理错误
                if (response.config?.autoHandleError !== false) {
                    $Message.error({
                        title: message
                    });
                }
                return response;
            },
            error => {
                if (error.config?.url) {
                    closeLoading(error.config.url);
                }
                if (error.config?.autoHandleError !== false && error.response) {
                    errHandle(error.response);
                } else if (error.config?.autoHandleError !== false && isOptWriteTimeout(error)) {
                    // opt/edge-call：写请求超时时后端可能仍在执行，提示用户而不是静默失败，避免重复提交
                    $Message.error({ title: i18n.global.t('meos_control_web.request_timeout') });
                } else {
                    console.log('cancel', error.request);
                    // 控制台不展示取消请求错误
                    if (axios.isCancel(error)) {
                        return new Promise(() => {});
                    }
                }
                return Promise.reject(error.response || error);
            }
        );
    }
}

// opt/edge-call F1：默认超时从 24 小时改为分档：
// - GET 等查询 15 秒，后端卡住时页面不再一直挂着请求；
// - POST/PUT/DELETE 等写请求 2 分钟（批量下发、批量设参、复制配置等在边缘逐对象执行，可能超过 15 秒）；
// - 导入导出、上传下载、批量/复制/应用/重置/同步类 10 分钟。
// 调用处显式传了 timeout 的不动。
const DEFAULT_TIMEOUT_MS = 15 * 1000;
const WRITE_TIMEOUT_MS = 2 * 60 * 1000;
const LONG_TIMEOUT_MS = 10 * 60 * 1000;
const LONG_REQUEST_URL = /export|import|upload|download|excel|report|file|batch|copy|apply|reset|sync/i;
const READ_METHODS = ['get', 'head', 'options'];

const isOptWriteTimeout = (error: any): boolean => error?.code === 'ECONNABORTED' && !READ_METHODS.includes(String(error?.config?.method || 'get').toLowerCase());

const isLongRequest = (cfg: any): boolean =>
    cfg?.responseType === 'blob' ||
    cfg?.responseType === 'arraybuffer' ||
    (typeof FormData !== 'undefined' && cfg?.data instanceof FormData) ||
    LONG_REQUEST_URL.test(cfg?.url || '');

export const applyOptTimeout = (cfg: any) => {
    // 只在沿用默认超时时调整；调用处显式传了 timeout 的不动
    if (!cfg || cfg.timeout !== DEFAULT_TIMEOUT_MS) return cfg;
    if (isLongRequest(cfg)) {
        cfg.timeout = LONG_TIMEOUT_MS;
    } else if (!READ_METHODS.includes(String(cfg.method || 'get').toLowerCase())) {
        cfg.timeout = WRITE_TIMEOUT_MS;
    }
    return cfg;
};

const config: CreateAxiosDefaults = {
    baseURL: '/',
    timeout: DEFAULT_TIMEOUT_MS,
    headers: {
        post: {
            'Content-Type': 'application/json'
        }
    }
};
export default new Http(config);

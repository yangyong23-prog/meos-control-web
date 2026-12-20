import { createI18n } from 'vue-i18n';
import zhLocale from '@/locales/langs/zh.json'; // 中文简体
import enLocale from '@/locales/langs/en.json'; // 英文
const messages = {
    en: {
        ...enLocale
    },
    zh: {
        ...zhLocale
    }
};

export const LANG_LOCALE_KEY = 'x-frame-language';
export const DEFAULT_LANG = 'zh';

// 请求头保留收到的原始语系，由后端处理不支持的语系。
export const getRequestLang = initLang => {
    const localLang = localStorage.getItem(LANG_LOCALE_KEY);
    return localLang || initLang;
};

export const getLocaleLang = initLang => {
    const lang = getRequestLang(initLang);
    // 仅前端显示回退到中文，不修改原始语系。
    return Object.prototype.hasOwnProperty.call(messages, lang) ? lang : DEFAULT_LANG;
};

export function getLanguage() {
    // 如果有默认语言则选择默认语言
    let chooseLanguage = getLocaleLang(DEFAULT_LANG);
    const lang = chooseLanguage;
    // 当下语言由于枚举配置问题，导致无法异步设置语言，只能通过localStorage存储
    document.documentElement.setAttribute('lang', lang);
    return lang;
}

const i18n = createI18n({
    locale: getLanguage(),
    messages
});

export default i18n;

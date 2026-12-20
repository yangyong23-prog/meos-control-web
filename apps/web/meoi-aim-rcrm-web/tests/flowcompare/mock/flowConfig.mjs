// 图流动对拍的"固定参数"（全局只此一份，多个 chart mock 共用）。
// 图模版/引擎相关的常量配置，不随 chartData 变化。
// 各 chart mock 文件不要重复定义，只 import 这里即可。

export const lineTypesInPairs = [
    { graphCode: 'CoolingWaterLoop' },
    { graphCode: 'ChillWaterLoop' },
    { graphCode: 'BuriedWaterNetwork' },
    { graphCode: 'HeatWaterLoop' },
    { graphCode: 'SteamHeatingPipes' },
    { graphCode: 'MechForArch' },
    { graphCode: 'GlycolNetwork' },
    { graphCode: 'ModeGlycolLoop' }
];
export const graphCodeForPumps = [
    'ChillWaterLoop',
    'CoolingWaterLoop',
    'BuriedWaterNetwork',
    'HeatWaterLoop',
    'SteamHeatingPipes',
    'MechForArch',
    'GlycolNetwork',
    'ModeGlycolLoop'
];
export const pumpClassCodes = [
    'ACCHCH',
    'ACGEFP',
    'ACCISP',
    'ACCCOP',
    'ACCHHP',
    'ACCCCP',
    'ACCCGP',
    'ACCGP',
    'ACCPC',
    'ACOPC'
];

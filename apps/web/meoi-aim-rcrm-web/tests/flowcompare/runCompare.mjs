/**
 * flowcompare 对拍脚本
 * 目的：对同一份 mock chartData，对比
 *   - 旧口径(oracle)：消费侧 useLineFlow.js 的真实运行时判定 isShouldFlow
 *   - 新口径(new)：lineFlowAutoAnalysis(静态建 ruleGroup) + lineFlowEvaluator(纯求值)
 * IOT 真值不必手写：脚本会根据图上受控设备的 classCode 自动生成多组状态快照
 * （全开 / 全关 / 逐台关 / 逐台开），并跨 line × mode × 快照对拍 needFlow，报 DIFF。
 * mode 集合也从图上各线 view 的工况(conditionMapDir) 自动收集；无工况线按 null 判定。
 *
 * 运行：
 *   node runCompare.mjs
 *   node runCompare.mjs mockChartA        # 只跑名为 mockChartA 的 mock
 *   node runCompare.mjs mockChartB --strict # 在默认快照之外,每轮再追加 STRICT_RANDOM_COUNT 张整轮随机快照
 *                                          # (每设备单值、跨线共享一致),随机部分单列 STRICT 结果
 *   node runCompare.mjs mockChartB --strict --seed 42 # 固定随机种子,使 STRICT 结果可复现；不给 --seed 则每次随机
 */
import oracleDefault from './oracle.mjs';
import lineFlowAutoAnalysis from './analysis.mjs';
import { evaluateLineFlow } from './evaluator.mjs';
import { infoCodeOfConditionObject } from './lineFlowShared.mjs';

import * as mockA from './mock/mockChartA.mjs';
import * as mockB from './mock/mockChartB.mjs';
import * as mockC from './mock/mockChartC.mjs';
import * as mockD from './mock/mockChartD.mjs';
import * as mockE from './mock/mockChartE.mjs';
import * as mockF from './mock/mockChartF.mjs';
import * as mockG from './mock/mockChartG.mjs';
import * as mockH from './mock/mockChartH.mjs';
import * as mockI from './mock/mockChartI.mjs';
import * as mockJ from './mock/mockChartJ.mjs';
import * as mockK from './mock/mockChartK.mjs';
import * as mockL from './mock/mockChartL.mjs';
import * as flowConfig from './mock/flowConfig.mjs';

const mocks = {
    mockChartA: mockA,
    mockChartB: mockB,
    mockChartC: mockC,
    mockChartD: mockD,
    mockChartE: mockE,
    mockChartF: mockF,
    mockChartG: mockG,
    mockChartH: mockH,
    mockChartI: mockI,
    mockChartJ: mockJ,
    mockChartK: mockK,
    mockChartL: mockL
};

const args = process.argv.slice(2);
// 要跑的 mock 名；缺省全跑。
// 注意：--seed <N> 的 N 是参数值、不是 mock 名，解析时必须跳过（否则 `--strict --seed 42`
// 会把 42 当成 mock 名，导致 "未找到 mock: 42" 而整个入口跑不起来）。
const only = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--seed');
const strict = args.includes('--strict'); // 每轮追加 STRICT_RANDOM_COUNT 张整轮随机快照(单列 STRICT 结果)

// --seed <N>:固定随机种子使 --strict 可复现。mulberry32 为确定性 PRNG。
const mulberry32 = seed => {
    let a = seed | 0;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};
let newRandom;
const seedIdx = args.indexOf('--seed');
const seedRaw = seedIdx >= 0 ? Number(args[seedIdx + 1]) : NaN;
// 随机源：带 --seed 时用确定性 PRNG，否则用原生 Math.random(每次运行不同)
const nextRandom = () => (newRandom ? newRandom() : Math.random());
if (!Number.isNaN(seedRaw)) newRandom = mulberry32(seedRaw);

// ---------------- 工具 ----------------
// 判定用的信息点 infoCode 由对象 classCode/objType 推导
// （口径与求值器 isDeviceOpened / 订阅收集共用 lineFlowShared.infoCodeOfConditionObject，避免多份漂移）
const infoCodeOf = infoCodeOfConditionObject;

const flattenPumps = pumps => {
    const out = [];
    (pumps || []).forEach(p => {
        if (Array.isArray(p)) {
            out.push(...p);
        } else if (p) {
            out.push(p);
        }
    });
    return out;
};

// 单个设备某开/关态对应的 IOT 值（与 generateSnapshots 同口径：调节阀以 openingThreshold=50 为界）
const valueFor = (code, open) => ({
    dataValue: open ? (code === 'opening' ? '50' : '1') : '0'
});

// --strict 随机采样张数（每轮）：整轮一张表 = 每个设备在该表内只掷一个固定开/关值，
// 同一张表被该轮所有线共享 ⇒ 跨线共享设备在该表里天然只有一个值、不会重复/矛盾生成。
const STRICT_RANDOM_COUNT = 32;
// 为同一份设备集生成 count 张“整轮随机真值表”。设备不足或 count<=0 返回空。
const sampleRandomSnapshots = (deviceSpecs, count) => {
    const snaps = [];
    const specs = (deviceSpecs || []).map(s => ({ ...s, infoCode: infoCodeOf(s) }));
    for (let k = 0; k < count; k++) {
        const values = {};
        specs.forEach(s => {
            values[`${s.id}:${s.infoCode}`] = valueFor(s.infoCode, nextRandom() >= 0.5);
        });
        snaps.push({ name: `rand-${k + 1}`, values });
    }
    return snaps;
};

// 收集会被 isShouldFlow 判定的设备（线自身阀 + 关联/端点泵），来自 oracle 构建好的结构。
// 传 lineIds(可选)则只统计这些线的设备；缺省统计整张图。
const collectDeviceSpecs = (lineInfoMap, lineIds) => {
    const ids = lineIds ? new Set(lineIds) : null;
    const found = new Map();
    Object.entries(lineInfoMap || {})
        .filter(([lid]) => !ids || ids.has(lid))
        .forEach(([, lineInfo]) => {
            const objs = [
                ...(lineInfo.onOffPassByObjs || []),
                ...(lineInfo.regulatingPassByObjs || []),
                ...flattenPumps(lineInfo.relPumps || [])
            ];
            objs.forEach(obj => {
                if (obj && obj.id && !found.has(obj.id)) {
                    found.set(obj.id, { id: obj.id, classCode: obj.classCode, objType: obj.objType });
                }
            });
        });
    return Array.from(found.values());
};

// 自动生成 IOT 真值快照，覆盖几类关键状态（O(N)，避免 2^N 穷举爆炸）：
//   all-open           全开            —— 测 AND 约束全满足时
//   all-closed         全关            —— 测任一 AND 缺一即停(结构性差异最易暴露)
//   only-<id>-closed   逐台关(余全开)  —— 测“缺该依赖是否停” (AND)
//   only-<id>-open     逐台开(余全关)  —— 测“是否单依赖即够” (单 pump/单阀直通场景)
const generateSnapshots = deviceSpecs => {
    const snapshots = [];
    const keyOf = (id, code) => `${id}:${code}`;
    const makeVal = (code, open) => valueFor(code, open);

    const specs = (deviceSpecs || []).map(spec => ({ ...spec, infoCode: infoCodeOf(spec) }));

    const buildValues = isOpen => {
        const values = {};
        specs.forEach(s => {
            values[keyOf(s.id, s.infoCode)] = makeVal(s.infoCode, isOpen);
        });
        return values;
    };

    // 1. 全开 / 全关
    snapshots.push({ name: 'all-open', values: buildValues(true) });
    snapshots.push({ name: 'all-closed', values: buildValues(false) });

    // 2. 逐台关（其余开） / 逐台开（其余关）
    specs.forEach(s => {
        snapshots.push({
            name: `only-${s.id}-closed`,
            values: Object.fromEntries(specs.map(o => [keyOf(o.id, o.infoCode), makeVal(o.infoCode, o.id !== s.id)]))
        });
        snapshots.push({
            name: `only-${s.id}-open`,
            values: Object.fromEntries(specs.map(o => [keyOf(o.id, o.infoCode), makeVal(o.infoCode, o.id === s.id)]))
        });
    });

    return snapshots;
};

// 工况语义：真实系统同一时刻仅一个“当前工况”；跑批时把每个工况(mode)当作一轮，
// 无工况 round 用 NULL_MODE 表示。线只在自己真实适用的 mode 下被验证。
const NULL_MODE = '__NULL__';
const OPERATING_SCOPE = ['1.1', '1.2', '1.3', '1.4', '1.5'];

// 由快照 values 表构造稳定 getIotData：未命中视为 {dataValue:null}
const makeIotGetterFactory = values => (id, infoCode) => values[`${id}:${infoCode}`] ?? { dataValue: null };

// ---------------- 对拍主流程 ----------------
function runOne(name, mod, doStrict) {
    console.log(`\n========== mock: ${name} ==========`);
    // 已知差异探针（mock 导出 expectedDiff，如“组合A：越界工况线”）的不一致是语义上已知、
    // 暂缓修复的：随机快照只会重复命中同一差异、不提供新信息，反而会把已知差异误报成 STRICT FAIL，
    // 故这类 mock 跳过 STRICT 随机快照，只跑默认快照（默认部分仍由 expectedDiff 判定为“探针 PASS”）。
    const isKnownDiffProbe = mod.expectedDiff != null;
    const runStrict = doStrict && !isKnownDiffProbe;
    if (doStrict && isKnownDiffProbe) {
        console.log('  ⏭ 已知差异探针（expectedDiff）：跳过 STRICT 随机快照，仅跑默认快照。');
    }

    const chartData = mod.chartData ?? mod.default;
    // 固定参数全局一份，来自 flowConfig
    const { pumpClassCodes, lineTypesInPairs, graphCodeForPumps } = flowConfig;
    const sharedParams = { lineTypesInPairs, graphCodeForPumps, pumpClassCodes };

    // ---- 旧口径：构建一次结构 ----
    const oracle = oracleDefault(
        {}, // props（oracle 未见使用于判定核心）
        {
            chart: { value: { traverseModels: () => {} } },
            idMapInfoCodes: { value: {} },
            useFlowAnimation: { value: true },
            openingThreshold: { value: 50 },
            ...sharedParams
        }
    );
    oracle.prepareLineFlow(chartData);
    const oldLineIdInfo = oracle.getLineIdInfo();
    const oldLineIds = Object.keys(oldLineIdInfo || {});

    // ---- 新口径：构建一次结构 ----
    const session = lineFlowAutoAnalysis(chartData, sharedParams);
    const buildResult = session.analyzeBuild();
    const newLineInfo = session.lineIdInfo || buildResult?.lineIdInfo || {};
    const newLineIds = Object.keys(newLineInfo || {});

    // ---- 节点型水阀整图跳过判定 ----
    // 不能仅凭 chartData 里存在“独立通断/调节阀 equipmentNode”就整图跳过：
    // 若这些独立阀实为【情况9】(市政/换热器/凝结水管,simulation9Type)保护、未进入
    // nodeValveContext(topologyValid=false)，则它们与普通嵌入阀无异，旧逻辑 useLineFlow.js
    // 本就支持、可正常对拍——供热供/回(板换-市政)段即属此类，不应整图跳过。
    // 唯有真正构成节点阀链路(topologyValid)才需要新实现能力，此时旧逻辑无法支持 → 跳过本图。
    const hasGenuineNodeValve = Object.values(newLineInfo || {}).some(
        li => li?.nodeValveContext?.topologyValid === true
    );
    if (hasGenuineNodeValve) {
        console.log(
            '  ⏭ 该 mock 含真正独立的节点型水阀(构成节点阀链路)——旧逻辑 useLineFlow.js 尚不支持节点阀，跳过本图对拍。'
        );
        return;
    }

    // 流程：先求“有效工况分组”【每条线只在真实适用的 mode 下】：无工况线→null；带工况线→其 conditionMapDir 键。
    // 每个有效工况(含 null)为一轮；每轮先据此轮适用线生成 IOT 快照，再以“当前工况=该 mode”逐线×快照对比。
    // 有效工况数组为空 ⇒ 只有 null 一轮。
    // 这也贴合真实单一当前工况：不必把线塞进它不支持的 mode 空跑。
    // 返回 Map<modeKeyString(null 用 NULL_MODE), lineId[]>，便于按轮分块验证。
    const linesByMode = new Map();
    const allLineIds = Array.from(new Set([...newLineIds, ...oldLineIds]));
    const eligibleOf = li => {
        const keys = Object.keys(li?.conditionMapDir || {});
        return keys.length ? keys : [NULL_MODE];
    };
    for (const lineId of allLineIds) {
        const li = newLineInfo[lineId] || oldLineIdInfo[lineId];
        for (const mode of eligibleOf(li)) {
            if (!linesByMode.has(mode)) linesByMode.set(mode, []);
            linesByMode.get(mode).push(lineId);
        }
    }

    // 新求值器 ctx：依赖线改用“同当前工况、同 IOT 快照”递归求其是否可流（对齐根 useLineFlow / 消费端），不硬编码假值
    const makeEvalCtx = (fetch, modeKey) => {
        const ctx = {
            getIotData: fetch,
            getObjById: id0 => (session.idMapObj || {})[id0],
            openingThreshold: { value: 50 },
            isAnyDependenceLineFlowing: lineIds =>
                (lineIds || []).some(lineId => {
                    const depLine = newLineInfo[lineId];
                    if (!depLine) return false;
                    try {
                        return evaluateLineFlow(depLine, modeKey, ctx)?.needFlow === true;
                    } catch (e) {
                        return false;
                    }
                })
        };
        return ctx;
    };

    // 遍历每个“当前工况”为独立一轮：每轮据此轮适用线生成一批 IOT 快照
    let total = 0;
    let diff = 0;
    let strictTot = 0; // --strict: 线级穷举/单调边界样本总数
    let strictDiff = 0;
    for (const mode of linesByMode.keys()) {
        const modeKey = mode === NULL_MODE ? null : mode; // null 代表“无工况/当前工况无效”
        const lines = linesByMode.get(mode);
        // 该轮适用线 → 其受控设备 → generateSnapshots 生成这一轮要跑的 IOT 快照批
        const roundDevices = collectDeviceSpecs(oldLineIdInfo, lines);
        const iotSnapshots = generateSnapshots(roundDevices);
        // --strict: 额外为该轮生成 STRICT_RANDOM_COUNT 张“整轮随机”快照(每设备单值、跨线共享一致)，逐线都对拍
        const roundRandomSnaps = runStrict ? sampleRandomSnapshots(roundDevices, STRICT_RANDOM_COUNT) : [];
        let roundTot = 0;
        let roundDiff = 0;
        const roundStrictStart = strictTot;
        const roundStrictDiffStart = strictDiff;
        console.log(
            `  轮[当前工况=${modeKey}] 适用线=${lines.length} 设备=${roundDevices.length} IOT快照=${
                iotSnapshots.length + roundRandomSnaps.length
            }`
        );

        for (const lineId of lines) {
            const nLine = newLineInfo[lineId];
            // 默认口径:本线 × 本轮默认快照(全开/全关/逐台开/逐台关)
            for (const snap of iotSnapshots) {
                const fetch = makeIotGetterFactory(snap.values);
                roundTot += 1;

                // --- 旧口径 needFlow ---
                let oldNeed = null;
                let oldDir = null;
                try {
                    oracle.setInjectedGetIotData(fetch); // 注入本快照 IOT
                    const r = oracle.evalLine(lineId, modeKey);
                    oldNeed = r.needFlow;
                    oldDir = r.curDir;
                } catch (e) {
                    oldNeed = `ERR:${e.message}`;
                }

                // --- 新口径 needFlow ---
                let newNeed = null;
                let newDir = null;
                try {
                    const r = evaluateLineFlow(nLine, modeKey, makeEvalCtx(fetch, modeKey));
                    newNeed = r?.needFlow;
                    newDir = r?.direction;
                } catch (e) {
                    newNeed = `ERR:${e.message}`;
                }

                const oldBool = oldNeed === true;
                const newBool = newNeed === true;
                const isSame = oldBool === newBool;

                if (!isSame) {
                    roundDiff += 1;
                    console.log(
                        `  [DIFF] line=${lineId} mode=${modeKey} snap=${snap.name}
            old.needFlow=${oldNeed} (dir=${oldDir})
            new.needFlow=${newNeed} (dir=${newDir})`
                    );
                }
            }
            // --strict: 本线再在每张“整轮随机”快照上与旧口径对拍（随机快照为整轮一致，非逐线隔离）
            for (const snap of roundRandomSnaps) {
                const fetch = makeIotGetterFactory(snap.values);
                strictTot += 1;
                let sOld = null;
                let sNew = null;
                try {
                    oracle.setInjectedGetIotData(fetch);
                    sOld = oracle.evalLine(lineId, modeKey).needFlow;
                } catch (e) {
                    sOld = `ERR:${e.message}`;
                }
                try {
                    sNew = evaluateLineFlow(nLine, modeKey, makeEvalCtx(fetch, modeKey))?.needFlow;
                } catch (e) {
                    sNew = `ERR:${e.message}`;
                }
                if (!!(sOld === true) !== !!(sNew === true)) {
                    strictDiff += 1;
                    console.log(
                        `    [STRICT][DIFF] line=${lineId} mode=${modeKey} ${snap.name} old=${sOld} new=${sNew}`
                    );
                }
            }
        }

        console.log(`  -- 轮[当前工况=${modeKey}] 适用线=${lines.length} 组合=${roundTot} 不一致=${roundDiff}`);
        total += roundTot;
        diff += roundDiff;
        if (runStrict) {
            console.log(
                `  -- 轮[当前工况=${modeKey}] [STRICT] 随机样本=${strictTot - roundStrictStart} 不一致=${
                    strictDiff - roundStrictDiffStart
                }（本轮）`
            );
        }
    }

    // 汇总
    console.log(`  [概览] 线数=${allLineIds.length} 判定组合=${total} 不一致=${diff}`);
    // 已知差异探针：mock 导出 expectedDiff（预期不一致组合数）且命中时视为探针 PASS（用于记录暂缓修复的语义差异，如“组合A：越界工况线”）
    const isExpectedProbe = mod.expectedDiff != null && diff === mod.expectedDiff && diff > 0;
    if (isExpectedProbe) {
        console.log(
            `  ⏭ 已知差异探针 PASS —— 命中预期 ${diff} 处不一致（见 mock 头注释）；语义确认/修复后请移除该 mock 的 expectedDiff。`
        );
    } else if (diff === 0 && total > 0) {
        console.log('  ✅ PASS —— 旧口径(isShouldFlow) 与 新口径(evaluateLineFlow) 判定一致。');
    } else if (diff > 0) {
        console.log(`  ❌ FAIL —— ${diff}/${total} 组合不一致，以上方 [DIFF] 行为准，请核对。`);
    } else if (diff === 0) {
        console.warn('  ⚠️  无任何组合被求值 —— 请检查 mock 是否有有效 lineVos。');
    }
    if (runStrict && strictTot > 0) {
        console.log(`  [STRICT 概览] 随机样本=${strictTot} 不一致=${strictDiff}`);
        if (strictDiff === 0) {
            console.log('  ✅ STRICT PASS —— 整轮随机快照下旧新口径仍一致。');
        } else {
            console.log(`  ❌ STRICT FAIL —— ${strictDiff}/${strictTot} 不一致，以上方 [STRICT][DIFF] 行为准。`);
        }
    }
    if (oldLineIds.length === 0 || newLineIds.length === 0) {
        console.warn('  ⚠️  某侧未产出任何 lineInfo —— 请检查 mock 是否真的让该侧建出了结构。');
    }
}

// ---------------- 入口 ----------------
const toRun = only ? { [only]: mocks[only] } : mocks;
for (const [name, mod] of Object.entries(toRun)) {
    if (!mod) {
        console.error(`  未找到 mock: ${only}`);
        process.exit(1);
    }
    runOne(name, mod, strict);
}

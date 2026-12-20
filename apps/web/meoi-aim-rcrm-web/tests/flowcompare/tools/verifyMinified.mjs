/**
 * mock 最小化 —— 原图 vs 瘦身图 语义一致性校验
 *
 * 对 mock-raw/（原始全量 dump）与 mock/（tools/minifyChart.mjs 生成的瘦身版）逐一对拍：
 *   1. 静态模型等值：两侧 lineInfo 集合一致，且每条线的 flowRulesByMode(统一规则模型) 深比较一致；
 *   2. 判定等值：按 runCompare 相同的「工况轮 × 线 × IOT 快照（默认+确定性随机）」比较
 *      oracle(旧) 与 new(新) 的 needFlow/direction，两侧逐行一致。
 *
 * 用法： node tools/verifyMinified.mjs            # 校验全部 mockChartA..I
 *        node tools/verifyMinified.mjs mockChartB # 只校验指定一个
 * 全部一致退出码 0；任何差异打印并退出码 1。
 */
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';
import oracleDefault from '../oracle.mjs';
import lineFlowAutoAnalysis from '../analysis.mjs';
import { evaluateLineFlow } from '../evaluator.mjs';
import { infoCodeOfConditionObject } from '../lineFlowShared.mjs';
import * as flowConfig from '../mock/flowConfig.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..');

// J 为手工构造的回归锁（无原始 dump），不参与原图-瘦身比对
const NAMES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'K', 'L'].map(n => `mockChart${n}`);
const only = process.argv[2];
const sharedParams = {
    lineTypesInPairs: flowConfig.lineTypesInPairs,
    graphCodeForPumps: flowConfig.graphCodeForPumps,
    pumpClassCodes: flowConfig.pumpClassCodes
};
const NULL_MODE = '__NULL__';
const OPERATING_SCOPE = ['1.1', '1.2', '1.3', '1.4', '1.5'];
const STRICT_RANDOM_COUNT = 64;
const RANDOM_SEED = 20260904;

const valueFor = (code, open) => ({ dataValue: open ? (code === 'opening' ? '50' : '1') : '0' });
const mulberry32 = seed => {
    let a = seed | 0;
    return () => {
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
};

const flattenPumps = pumps => {
    const out = [];
    (pumps || []).forEach(p => {
        if (Array.isArray(p)) out.push(...p);
        else if (p) out.push(p);
    });
    return out;
};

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

const generateSnapshots = deviceSpecs => {
    const snapshots = [];
    const keyOf = (id, code) => `${id}:${code}`;
    const specs = (deviceSpecs || []).map(s => ({ ...s, infoCode: infoCodeOfConditionObject(s) }));
    const buildValues = isOpen => {
        const values = {};
        specs.forEach(s => {
            values[keyOf(s.id, s.infoCode)] = valueFor(s.infoCode, isOpen);
        });
        return values;
    };
    snapshots.push({ name: 'all-open', values: buildValues(true) });
    snapshots.push({ name: 'all-closed', values: buildValues(false) });
    specs.forEach(s => {
        snapshots.push({
            name: `only-${s.id}-closed`,
            values: Object.fromEntries(specs.map(o => [keyOf(o.id, o.infoCode), valueFor(o.infoCode, o.id !== s.id)]))
        });
        snapshots.push({
            name: `only-${s.id}-open`,
            values: Object.fromEntries(specs.map(o => [keyOf(o.id, o.infoCode), valueFor(o.infoCode, o.id === s.id)]))
        });
    });
    return snapshots;
};

const sampleRandomSnapshots = (deviceSpecs, count, rand) => {
    const snaps = [];
    const specs = (deviceSpecs || []).map(s => ({ ...s, infoCode: infoCodeOfConditionObject(s) }));
    for (let k = 0; k < count; k += 1) {
        const values = {};
        specs.forEach(s => {
            values[`${s.id}:${s.infoCode}`] = valueFor(s.infoCode, rand() >= 0.5);
        });
        snaps.push({ name: `rand-${k + 1}`, values });
    }
    return snaps;
};

const eligibleOf = li => {
    const keys = Object.keys(li?.conditionMapDir || {});
    return keys.length ? keys : [NULL_MODE];
};

const loadModule = async rel => {
    const mod = await import(pathToFileURL(join(root, rel)).href);
    return mod;
};

/**
 * 对一份 chartData 跑出完整判定表： Map<`modeKey|lineId|snap`, `oldBool|oldDir|newBool|newDir`>
 */
const evaluateChart = (chartData, rand) => {
    const oracle = oracleDefault(
        {},
        {
            chart: { value: { traverseModels: () => {} } },
            idMapInfoCodes: { value: {} },
            useFlowAnimation: { value: true },
            openingThreshold: { value: 50 },
            ...sharedParams
        }
    );
    oracle.prepareLineFlow(chartData);
    const oldInfo = oracle.getLineIdInfo();

    const session = lineFlowAutoAnalysis(chartData, sharedParams);
    session.analyzeBuild();
    const newInfo = session.lineIdInfo;

    // 1) 静态模型一致性素材：每条线 flowRulesByMode 序列化
    const flowModels = {};
    for (const [lineId, li] of Object.entries(newInfo || {})) {
        flowModels[lineId] = JSON.stringify(li?.flowRulesByMode || null);
    }

    const allLineIds = Array.from(new Set([...Object.keys(oldInfo || {}), ...Object.keys(newInfo || {})]));
    const linesByMode = new Map();
    for (const lineId of allLineIds) {
        const li = newInfo[lineId] || oldInfo[lineId];
        for (const mode of eligibleOf(li)) {
            if (!linesByMode.has(mode)) linesByMode.set(mode, []);
            linesByMode.get(mode).push(lineId);
        }
    }

    const makeIotGetterFactory = values => (id, infoCode) => values[`${id}:${infoCode}`] ?? { dataValue: null };
    const rows = new Map();
    const flowDiffRows = {};

    for (const mode of linesByMode.keys()) {
        const modeKey = mode === NULL_MODE ? null : mode;
        const lines = linesByMode.get(mode);
        const roundDevices = collectDeviceSpecs(oldInfo, lines);
        const iotSnapshots = generateSnapshots(roundDevices);
        const randomSnaps = sampleRandomSnapshots(roundDevices, STRICT_RANDOM_COUNT, rand);

        for (const lineId of lines) {
            const nLine = newInfo[lineId];
            for (const snap of [...iotSnapshots, ...randomSnaps]) {
                const fetch = makeIotGetterFactory(snap.values);
                let oldRes = { needFlow: null, direction: null };
                try {
                    oracle.setInjectedGetIotData(fetch);
                    const r = oracle.evalLine(lineId, modeKey);
                    oldRes = { needFlow: r?.needFlow === true, direction: String(r?.curDir) };
                } catch (e) {
                    oldRes = { needFlow: 'ERR', direction: String(e.message).slice(0, 40) };
                }
                let newRes = { needFlow: null, direction: null };
                try {
                    const ctx = {
                        getIotData: fetch,
                        getObjById: id0 => (session.idMapObj || {})[id0],
                        openingThreshold: { value: 50 },
                        isAnyDependenceLineFlowing: depLineIds =>
                            (depLineIds || []).some(depId => {
                                const depLine = newInfo[depId];
                                if (!depLine) return false;
                                try {
                                    return evaluateLineFlow(depLine, modeKey, ctx)?.needFlow === true;
                                } catch (e2) {
                                    return false;
                                }
                            })
                    };
                    const r = evaluateLineFlow(nLine, modeKey, ctx);
                    newRes = { needFlow: r?.needFlow === true, direction: String(r?.direction) };
                } catch (e) {
                    newRes = { needFlow: 'ERR', direction: String(e.message).slice(0, 40) };
                }
                rows.set(`${modeKey}|${lineId}|${snap.name}`, `${oldRes.needFlow}|${oldRes.direction}|${newRes.needFlow}|${newRes.direction}`);
            }
        }
    }
    return { rows, flowModels, oldLineCount: Object.keys(oldInfo || {}).length, newLineCount: Object.keys(newInfo || {}).length };
};

const runOne = async name => {
    const rawMod = await loadModule(`mock-raw/${name}.mjs`);
    const minMod = await loadModule(`mock/${name}.mjs`);
    const rawChart = rawMod.chartData ?? rawMod.default;
    const minChart = minMod.chartData ?? minMod.default;
    // 同一确定性随机流喂两侧
    const raw = evaluateChart(rawChart, mulberry32(RANDOM_SEED));
    const min = evaluateChart(minChart, mulberry32(RANDOM_SEED));

    const issues = [];
    if (raw.oldLineCount !== min.oldLineCount || raw.newLineCount !== min.newLineCount) {
        issues.push(`线数量不一致 old:${raw.oldLineCount}->${min.oldLineCount} new:${raw.newLineCount}->${min.newLineCount}`);
    }
    const rawModelKeys = Object.keys(raw.flowModels).sort();
    const minModelKeys = Object.keys(min.flowModels).sort();
    if (rawModelKeys.join('|') !== minModelKeys.join('|')) {
        issues.push(`flowRulesByMode 线集合不一致`);
    } else {
        for (const lineId of rawModelKeys) {
            if (raw.flowModels[lineId] !== min.flowModels[lineId]) {
                issues.push(`线 ${lineId} 的 flowRulesByMode 不一致`);
                if (issues.length > 10) break;
            }
        }
    }

    const keys = Array.from(new Set([...raw.rows.keys(), ...min.rows.keys()])).sort();
    let rowDiff = 0;
    for (const key of keys) {
        const rv = raw.rows.get(key);
        const mv = min.rows.get(key);
        if (rv !== mv) {
            rowDiff += 1;
            if (rowDiff <= 10) issues.push(`判定不一致 ${key}: raw=[${rv}] min=[${mv}]`);
        }
    }
    if (rowDiff) issues.push(`判定行差异共 ${rowDiff} 处`);

    if (!issues.length) {
        console.log(`  ✅ ${name}：静态模型与 ${keys.length} 行判定与原图完全一致`);
        return true;
    }
    console.error(`  ❌ ${name}：${issues.length} 处差异（前若干条如下）`);
    issues.slice(0, 12).forEach(i => console.error(`     - ${i}`));
    return false;
};

const main = async () => {
    const names = only ? [only] : NAMES;
    let failed = 0;
    for (const name of names) {
        const mod = await loadModule(`mock/${name}.mjs`).catch(() => null);
        if (!mod) {
            console.error(`  ❌ ${name} 不存在`);
            failed += 1;
            continue;
        }
        if (!(await runOne(name))) failed += 1;
    }
    if (failed) {
        console.error(`verifyMinified 失败：${failed}/${names.length} 组不一致。`);
        process.exit(1);
    }
    console.log(`verifyMinified 通过：${names.length} 组原图与瘦身图语义一致。`);
};

main().catch(e => {
    console.error(e);
    process.exit(1);
});

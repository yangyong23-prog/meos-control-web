/**
 * 节点型水阀（node valve）静态分析独立运行脚本
 *
 * 用法：
 *   node runNodeValveAnalysis.mjs           # 跑全部 6 个场景
 *   node runNodeValveAnalysis.mjs basic     # 只跑指定场景（basic / chain / topoFail3 / dirContinuous / situation9 / pumpPath）
 *
 * 输出：每个场景下 lineFlowAutoAnalysis 的原始分析结构（nodeValveContext + flowRulesByMode），
 *       不与旧口径对拍（旧 useLineFlow.js 不支持节点阀）。
 */
import lineFlowAutoAnalysis from './analysis.mjs';
import { evaluateLineFlow } from './evaluator.mjs';
import { infoCodeOfConditionObject } from './lineFlowShared.mjs';
import * as flowConfig from './mock/flowConfig.mjs';

import {
    chartNV_Basic,
    chartNV_Chain,
    chartNV_TopoFail3,
    chartNV_DirContinuous,
    chartNV_Situation9,
    chartNV_PumpPath,
    chartNV_Rule2Penetrate,
    chartNV_Rule2Direction,
    chartNV_SharedPumpBehindValves,
    chartNV_ChainPumpBehindValves
} from './mock/mockChartNodeValve.mjs';

// ---- 场景注册 ----
const scenarios = {
    basic: { chartData: chartNV_Basic, label: 'A: 基础穿透（单阀）' },
    chain: { chartData: chartNV_Chain, label: 'B: 链式穿透（双阀串联）' },
    topoFail3: { chartData: chartNV_TopoFail3, label: 'C: 拓扑失败（3连接）' },
    dirContinuous: { chartData: chartNV_DirContinuous, label: 'D: 方向连续性（双阀链路）' },
    situation9: { chartData: chartNV_Situation9, label: 'E: 情况9隔离' },
    pumpPath: { chartData: chartNV_PumpPath, label: 'F: 泵路径方案' },
    rule2Penetrate: { chartData: chartNV_Rule2Penetrate, label: 'G: 规则2穿透找泵（to A）' },
    rule2Direction: { chartData: chartNV_Rule2Direction, label: 'H: 规则2方向过滤（to A / from B）' },
    sharedPumpBehindValves: { chartData: chartNV_SharedPumpBehindValves, label: 'I: 规则1共同泵（两侧都在阀后）' },
    chainPumpBehindValves: { chartData: chartNV_ChainPumpBehindValves, label: 'J: 链式双阀穿透找泵' }
};

// ---- 共享参数 ----
const sharedParams = {
    lineTypesInPairs: flowConfig.lineTypesInPairs,
    graphCodeForPumps: flowConfig.graphCodeForPumps,
    pumpClassCodes: flowConfig.pumpClassCodes
};

// ---- 工具函数 ----
const infoCodeOf = infoCodeOfConditionObject;

/** 为一条线的所有受控设备构造 IOT 全开快照（含阀 + 泵） */
const makeAllOpenSnapshot = (lineInfo, idMapObj) => {
    const values = {};
    const addDevice = obj => {
        if (!obj?.id) return;
        const infoCode = infoCodeOf(obj);
        if (!infoCode) return;
        values[`${obj.id}:${infoCode}`] = { dataValue: infoCode === 'opening' ? '50' : '1' };
    };

    // 阀设备：线自身途经阀 + 节点阀
    [
        ...(lineInfo.onOffPassByObjs || []),
        ...(lineInfo.regulatingPassByObjs || []),
        ...(lineInfo.nodeValveContext?.topologyValid ? lineInfo.nodeValveContext.nodeValveObjs || [] : [])
    ].forEach(addDevice);

    // 泵设备：从 flowRulesByMode 的 groups.conditions 中收集
    for (const rule of Object.values(lineInfo.flowRulesByMode || {})) {
        for (const group of rule.groups || []) {
            for (const cond of group.conditions || []) {
                (cond.deviceIds || []).forEach(id => {
                    const obj = idMapObj[id];
                    if (obj) addDevice(obj);
                });
            }
        }
    }

    return values;
};

// ---- 主流程 ----
const args = process.argv.slice(2);
const onlyKey = args.find(a => !a.startsWith('--'));

const toRun = onlyKey ? { [onlyKey]: scenarios[onlyKey] } : scenarios;

for (const [key, { chartData, label }] of Object.entries(toRun)) {
    if (!chartData) {
        console.error(`  未找到场景: ${key}，可选: ${Object.keys(scenarios).join(', ')}`);
        continue;
    }

    console.log(`\n${'='.repeat(60)}`);
    console.log(`场景 ${key}: ${label}`);
    console.log('='.repeat(60));

    // ---- 运行静态分析 ----
    const session = lineFlowAutoAnalysis(chartData, sharedParams);
    const buildResult = session.analyzeBuild();
    const lineIdInfo = session.lineIdInfo || buildResult?.lineIdInfo || {};
    const lineIds = Object.keys(lineIdInfo);

    if (lineIds.length === 0) {
        console.log('  ⚠️  未产出任何 lineInfo，请检查 mock 数据。');
        continue;
    }

    // ---- 逐线输出结构 ----
    for (const lineId of lineIds) {
        const info = lineIdInfo[lineId];
        const nvCtx = info.nodeValveContext;

        console.log(
            `\n--- 线 ${lineId} (${info.fromId} → ${info.toId}, graphCode=${info.graphCode}, relCode=${info.relCode}) ---`
        );

        // nodeValveContext
        if (nvCtx) {
            console.log('  nodeValveContext:');
            console.log(`    topologyValid   = ${nvCtx.topologyValid}`);
            if (!nvCtx.topologyValid) {
                console.log(`    invalidReason   = "${nvCtx.invalidReason}"`);
            }
            if (nvCtx.effectiveFromId) console.log(`    effectiveFromId = ${nvCtx.effectiveFromId}`);
            if (nvCtx.effectiveToId) console.log(`    effectiveToId   = ${nvCtx.effectiveToId}`);
            if (nvCtx.nodeValveObjs?.length) {
                console.log(
                    `    nodeValveObjs   = [${nvCtx.nodeValveObjs.map(o => `${o.id}(${o.classCode})`).join(', ')}]`
                );
            }
            if (nvCtx.lineIds?.length) {
                console.log(`    lineIds         = [${nvCtx.lineIds.join(', ')}]`);
            }
            if (nvCtx.directionValidMap) {
                console.log(`    directionValidMap = ${JSON.stringify(nvCtx.directionValidMap)}`);
            }
        } else {
            console.log('  nodeValveContext: null（非节点阀线或情况9保护）');
        }

        // flowRulesByMode
        const modes = info.flowRulesByMode ? Object.keys(info.flowRulesByMode) : [];
        if (modes.length) {
            console.log('  flowRulesByMode:');
            for (const mode of modes) {
                const rule = info.flowRulesByMode[mode];
                console.log(`    mode=${mode}: direction=${rule.direction}, groups=${rule.groups.length}`);
                rule.groups.forEach((g, i) => {
                    const condDesc = g.unconditional
                        ? 'unconditional=true'
                        : g.conditions?.length
                        ? g.conditions
                              .map(c => `{deviceIds=[${c.deviceIds.join(',')}], activationMode=${c.activationMode}}`)
                              .join(' AND ')
                        : '(无条件)';
                    console.log(`      group[${i}]: ${condDesc}`);
                });
            }
        }

        // 用全开快照跑 evaluateLineFlow
        if (modes.length) {
            const iotValues = makeAllOpenSnapshot(info, session.idMapObj);
            const getIotData = (id, code) => iotValues[`${id}:${code}`] ?? { dataValue: null };
            const evalCtx = {
                getIotData,
                getObjById: id => (session.idMapObj || {})[id],
                openingThreshold: { value: 50 },
                isAnyDependenceLineFlowing: () => false
            };

            for (const mode of modes) {
                try {
                    const result = evaluateLineFlow(info, mode, evalCtx);
                    console.log(
                        `    evaluateLineFlow(mode=${mode}): needFlow=${result?.needFlow}, direction=${result?.direction}`
                    );
                } catch (e) {
                    console.log(`    evaluateLineFlow(mode=${mode}): ERROR - ${e.message}`);
                }
            }
        }
    }

    // ---- 汇总 ----
    const withNvValid = lineIds.filter(id => lineIdInfo[id].nodeValveContext?.topologyValid === true);
    const withNvInvalid = lineIds.filter(
        id => lineIdInfo[id].nodeValveContext && !lineIdInfo[id].nodeValveContext.topologyValid
    );
    const withoutNv = lineIds.filter(id => !lineIdInfo[id].nodeValveContext);

    console.log(
        `\n  [汇总] 总线数=${lineIds.length}, topologyValid=true=${withNvValid.length}, topologyValid=false=${withNvInvalid.length}, 无nodeValveContext=${withoutNv.length}`
    );
}

// ============================================================
// 断言式回归锁：节点阀“拓扑穿透”后，找泵规则1—5 应能穿透节点阀看到泵。
// 旧逻辑(useLineFlow.js)不支持节点阀、无法对拍，故用“行为断言”锁定：
//   - 命中：仅阀后的泵开启也应可流；
//   - 过滤：方向不满足 to A / from B 的候选泵不得被采纳。
// ============================================================
const buildIotValues = (session, openIds) => {
    const values = {};
    Object.values(session.idMapObj || {}).forEach(obj => {
        const code = infoCodeOfConditionObject(obj);
        if (!code) return;
        const open = openIds.includes(obj.id);
        values[`${obj.id}:${code}`] = { dataValue: open ? (code === 'opening' ? '50' : '1') : '0' };
    });
    return values;
};

const evaluateNeedFlow = (session, lineId, openIds) => {
    const lineInfo = session.lineIdInfo[lineId];
    if (!lineInfo) return null;
    const values = buildIotValues(session, openIds);
    const ctx = {
        getIotData: (id, code) => values[`${id}:${code}`] ?? { dataValue: null },
        getObjById: id => (session.idMapObj || {})[id],
        openingThreshold: { value: 50 },
        isAnyDependenceLineFlowing: () => false
    };
    return evaluateLineFlow(lineInfo, 'DEFAULT', ctx)?.needFlow === true;
};

const penetrationCases = [
    {
        name: 'G 规则2穿透：泵在节点阀之后（to A）',
        chartData: chartNV_Rule2Penetrate,
        lineId: 'S',
        checks: [
            { desc: '仅 a1 开（直连泵路径，路径上无阀）→ 可流', open: ['a1'], expect: true },
            { desc: '仅 b1 开但 V 关（节点阀路径的阀未开）→ 不可流', open: ['b1'], expect: false },
            { desc: 'b1 + V 开（走节点阀路径）→ 可流', open: ['b1', 'V'], expect: true },
            { desc: 'a1、b1 都关 → 不可流', open: [], expect: false }
        ]
    },
    {
        name: 'H 规则2方向过滤：仅 to A / from B 命中',
        chartData: chartNV_Rule2Direction,
        lineId: 'S',
        checks: [
            { desc: 'P1 + V1 开（穿阀后流入 A）→ 可流', open: ['P1', 'V1'], expect: true },
            { desc: 'P1 开但 V1 关（该方案私有节点阀未开）→ 不可流', open: ['P1'], expect: false },
            { desc: '仅 P2 开（穿阀后从 A 外流）→ 不可流', open: ['P2', 'V1', 'V2'], expect: false }
        ]
    },
    {
        name: 'I 规则1共同泵：两侧都在节点阀之后',
        chartData: chartNV_SharedPumpBehindValves,
        lineId: 'S',
        checks: [
            { desc: 'P + V1 + V2 开（两侧节点阀路径）→ 可流', open: ['P', 'V1', 'V2'], expect: true },
            { desc: 'P + V1 开、V2 关（B 侧方案私有节点阀未开）→ 不可流', open: ['P', 'V1'], expect: false },
            { desc: 'P 关 → 不可流', open: [], expect: false }
        ]
    },
    {
        name: 'J 链式双阀穿透：穿两阀后流入 A',
        chartData: chartNV_ChainPumpBehindValves,
        lineId: 'S',
        checks: [
            { desc: 'P + V1 + V2 开 → 可流', open: ['P', 'V1', 'V2'], expect: true },
            { desc: 'P 开但 V2（调节阀）关 → 不可流', open: ['P', 'V1'], expect: false }
        ]
    }
];

if (!onlyKey) {
    let failed = 0;
    console.log(`\n${'='.repeat(60)}\n节点阀拓扑穿透：断言式回归锁\n${'='.repeat(60)}`);
    penetrationCases.forEach(({ name, chartData, lineId, checks }) => {
        const session = lineFlowAutoAnalysis(chartData, sharedParams);
        session.analyzeBuild();
        console.log(`\n[${name}]`);
        checks.forEach(({ desc, open, expect }) => {
            const actual = evaluateNeedFlow(session, lineId, open);
            const pass = actual === expect;
            if (!pass) failed += 1;
            console.log(`  ${pass ? '✅' : '❌'} ${lineId} ${desc} —— 期望 needFlow=${expect}，实际=${actual}`);
        });
    });

    // G 追加结构断言：方案级条件 —— [a1] OR ([V] AND [b1])
    // V 是“节点阀路径方案”的私有条件，只应出现在含 b1 的那条方案里，不得提为全局条件（否则会过度约束 a1）
    {
        const session = lineFlowAutoAnalysis(chartNV_Rule2Penetrate, sharedParams);
        session.analyzeBuild();
        const groups = session.lineIdInfo['S']?.flowRulesByMode?.DEFAULT?.groups ?? [];
        const fingerprint = groups
            .map(g => [...new Set((g.conditions ?? []).flatMap(c => c.deviceIds ?? []))].sort().join(','))
            .sort()
            .join(' | ');
        const expectFingerprint = ['a1', 'V,b1'].sort().join(' | ');
        const pass = groups.length === 2 && fingerprint === expectFingerprint;
        if (!pass) failed += 1;
        console.log(
            `\n  ${pass ? '✅' : '❌'} G S 方案级拆分 = [a1] 或 [V 且 b1] —— 期望 "${expectFingerprint}"，实际 "${fingerprint}"`
        );
    }

    // C 追加结构断言：拓扑失败(topologyValid=false)的链路不得产生“方案私有节点阀”
    {
        const session = lineFlowAutoAnalysis(chartNV_TopoFail3, sharedParams);
        session.analyzeBuild();
        const deviceIds = new Set(
            Object.values(session.lineIdInfo).flatMap(li =>
                Object.values(li.flowRulesByMode ?? {}).flatMap(rule =>
                    (rule.groups ?? []).flatMap(group => (group.conditions ?? []).flatMap(cond => cond.deviceIds ?? []))
                )
            )
        );
        const pass = !deviceIds.has('V');
        if (!pass) failed += 1;
        console.log(
            `\n  ${pass ? '✅' : '❌'} C 拓扑失败的链路不产生方案私有节点阀（条件不含 V）—— 实际条件设备={[${[
                ...deviceIds
            ].join(',')}]}`
        );
    }

    if (failed) {
        console.error(`\n❌ 节点阀穿透断言失败：${failed} 项。`);
        process.exitCode = 1;
    } else {
        console.log('\n✅ 节点阀穿透断言全部通过。');
    }
}

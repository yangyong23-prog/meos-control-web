/**
 * 打包节点（packNode）端点身份 —— 断言式回归锁
 *
 * 背景：
 *   打包节点在数据里是多个 ACZone 空间对象（图上显示为一个节点，如「空调控制分区 × 2」）。
 *   邻线收集（getLinesByLinkObj）早已按打包节点整体展开，端点校验却曾用“对象 id 精确相等”，
 *   导致同节点内兄弟空间支线上的水阀 / 水泵被误过滤：
 *     - 兄弟支管上的水阀进不了对方线的「toA / fromB 路径共同阀」；
 *     - 规则2 找泵无法穿透到兄弟空间支线所连的泵。
 *
 * 为什么用断言而不是对拍：
 *   该缺陷在旧口径（oracle）中同样存在，属于“新旧共错”，runCompare 只能发现移植偏差、
 *   发现不了共错，因此必须用断言把行为锁住。
 *
 * 数据（均为手工构造的最小拓扑，不依赖任何真实图纸 dump）：
 *   - mock/mockChartPackNode.mjs      场景 A/B 公共阀、场景 C 找泵
 *   - mock/mockChartPackNodeValve.mjs 场景 D 节点阀链路折叠出的逻辑线，端点落在打包节点内部
 *
 * 运行：node tests/flowcompare/runPackNodeRegression.mjs（或 npm run test:packnode）
 */
import lineFlowAutoAnalysis from './analysis.mjs';
import * as flowConfig from './mock/flowConfig.mjs';
import { chartPackNodeValveShare, chartPackNodePump, chartPackNodeBoth } from './mock/mockChartPackNode.mjs';
import chartPackNodeValveChain from './mock/mockChartPackNodeValve.mjs';

const params = {
    lineTypesInPairs: flowConfig.lineTypesInPairs,
    graphCodeForPumps: flowConfig.graphCodeForPumps,
    pumpClassCodes: flowConfig.pumpClassCodes
};

const analyze = chartData => {
    const session = lineFlowAutoAnalysis(chartData, params);
    return session.analyzeBuild().lineIdInfo;
};

// 汇总某条线所有泵方案条件里出现的设备 id（含自身阀 / 公共阀 / 泵）
const conditionDeviceIds = lineInfo => {
    const ids = new Set();
    Object.values(lineInfo?.flowRulesByMode || {}).forEach(mode => {
        (mode.groups || []).forEach(group => {
            (group.conditions || []).forEach(cond => {
                (cond.deviceIds || []).forEach(id => ids.add(id));
            });
        });
    });
    return ids;
};

let failed = 0;
const check = (name, passed, extra = '') => {
    console.log(`  ${passed ? '✅' : '❌'} ${name}${extra ? `  ${extra}` : ''}`);
    if (!passed) failed++;
};

console.log('========== 打包节点端点身份 回归锁 ==========');

// ---- 场景 A/B：公共阀按「打包节点整体」查找（双向对称）----
{
    const info = analyze(chartPackNodeValveShare);
    const idsL1 = conditionDeviceIds(info.L1); // Z1 → 分水器 D（自身阀 V1）
    const idsL2 = conditionDeviceIds(info.L2); // Z2 → 集水器 C（自身阀 V5）

    check(
        'L1 条件含兄弟空间支管上的 5#电动通断水阀（fromB 路径共同阀）',
        idsL1.has('V5'),
        idsL1.has('V5') ? '' : '← 打包节点端点身份判定回退'
    );
    check(
        'L2 条件含兄弟空间支管上的 1#电动通断水阀（toA 路径共同阀）',
        idsL2.has('V1'),
        idsL2.has('V1') ? '' : '← 打包节点端点身份判定回退'
    );
    check('L1 / L2 自身阀仍在条件中', idsL1.has('V1') && idsL2.has('V5'));
}

// ---- 场景 C：找泵需穿透到兄弟空间支线（规则2）----
{
    const info = analyze(chartPackNodePump);
    const idsL1 = conditionDeviceIds(info.L1); // Z1 → 分水器 D；兄弟支线 Z2 → 泵 P2
    check(
        'L1 候选泵包含兄弟空间支线所连的 P2（规则2 穿透）',
        idsL1.has('P2'),
        idsL1.has('P2') ? '' : '← 规则2 端点身份判定回退'
    );
}

// ---- 场景 E：兄弟支线是双向线（enableDir === BOTH）----
//   findToFromLines 里 BOTH 分支走的是另一条判断（不推导 targetId），历史上曾被漏改。
{
    const info = analyze(chartPackNodeBoth);
    check(
        '（场景自检）兄弟支线 L2 的 enableDir 为 BOTH',
        info.L2?.enableDir === 'BOTH',
        `enableDir=${info.L2?.enableDir}`
    );
    const idsL1 = conditionDeviceIds(info.L1);
    check(
        'L1 条件含兄弟空间「双向支线」上的 5#电动通断水阀（BOTH 分支端点判定）',
        idsL1.has('V5'),
        idsL1.has('V5') ? '' : '← findToFromLines 的 BOTH 分支回退'
    );
}

// ---- 场景 D：节点阀链路折叠出的逻辑线，端点落在打包节点内 ----
//   PN(打包节点: Z1 大商业 / Z2 影院) — V(节点阀) — P1(泵)；源线 L3: Z2 → 分水器
{
    const info = analyze(chartPackNodeValveChain);

    const ctx = info.L1?.nodeValveContext;
    const chainOk =
        Boolean(ctx?.topologyValid) &&
        ctx?.effectiveFromId === 'Z1' &&
        ctx?.effectiveToId === 'P1' &&
        (ctx?.nodeValveObjs || []).some(valve => valve.id === 'V');
    check(
        '节点阀链路折叠成功（有效端点 Z1 ↔ P1，途经阀 V）',
        chainOk,
        ctx
            ? `from=${ctx.effectiveFromId} to=${ctx.effectiveToId} valves=[${(ctx.nodeValveObjs || []).map(v => v.id).join(',')}]`
            : '未见 nodeValveContext'
    );

    const idsL3 = conditionDeviceIds(info.L3);
    check(
        'L3 条件含兄弟空间逻辑线上的 阀 V / 泵 P1（修复前为空）',
        idsL3.has('V') && idsL3.has('P1'),
        idsL3.has('V') && idsL3.has('P1') ? '' : '← 端点身份判定回退'
    );
}

console.log(
    failed
        ? `\n❌ 打包节点回归锁：${failed} 项断言失败`
        : '\n✅ 打包节点回归锁：全部断言通过'
);
process.exit(failed ? 1 : 0);

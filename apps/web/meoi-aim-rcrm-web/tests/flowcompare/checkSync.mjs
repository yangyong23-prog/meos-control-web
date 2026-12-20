/**
 * 对拍副本一致性校验
 *
 * 约定（见 README）：本目录（tests/flowcompare）下的 analysis.mjs / evaluator.mjs 分别是
 * 正式文件 lineFlowAutoAnalysis.js / lineFlowEvaluator.js 的可测副本，除以下“已知差异”外应逐字一致：
 *   1. js↔mjs 共享模块的 import 说明符不同（js 引 './lineFlowShared'，mjs 引 './lineFlowShared.mjs'）；
 *   2. evaluator.js 里仅供 lint 的 `// eslint-disable-next-line` 行在 .mjs 副本中不存在；
 *   3. lineFlowShared.js 与 tests/flowcompare/lineFlowShared.mjs 必须逐字一致。
 *
 * 用法： node checkSync.mjs   （不一致时退出码 1）
 * 改造顺序红线：先改本目录副本 → 跑测试全绿 → 再同步到正式 .js 文件，跑本脚本确认同步。
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
// 本目录 = <app>/tests/flowcompare；正式文件位于 <app>/src/views/RelationChartEditor/SidebarOperation/PipelineFlowCondition
const REAL_DIR = join(here, '../../src/views/RelationChartEditor/SidebarOperation/PipelineFlowCondition');

const read = rel => readFileSync(join(REAL_DIR, rel), 'utf8');
const readLocal = rel => readFileSync(join(here, rel), 'utf8');

const stripJsOnlyLintLines = text =>
    text
        .split('\n')
        .filter(line => !/^\s*\/\/\s*eslint-disable/.test(line))
        .join('\n');

// 归一化：共享模块 import 说明符（.js 无扩展 vs .mjs 带 .mjs）
const normalizeSharedImport = text =>
    text.replace(/from\s+'\.\/lineFlowShared(\.mjs)?'/g, "from './lineFlowShared.X'");

const pairs = [
    {
        name: 'lineFlowShared（JS 树 vs mjs 副本，须逐字一致）',
        a: read('lineFlowShared.js'),
        b: readLocal('lineFlowShared.mjs')
    },
    {
        name: 'lineFlowAutoAnalysis.js vs analysis.mjs',
        a: normalizeSharedImport(read('lineFlowAutoAnalysis.js')),
        b: normalizeSharedImport(readLocal('analysis.mjs'))
    },
    {
        name: 'lineFlowEvaluator.js vs evaluator.mjs',
        a: stripJsOnlyLintLines(normalizeSharedImport(read('lineFlowEvaluator.js'))),
        b: stripJsOnlyLintLines(normalizeSharedImport(readLocal('evaluator.mjs')))
    }
];

let failed = 0;
for (const { name, a, b } of pairs) {
    if (a === b) {
        console.log(`  ✅ ${name}`);
    } else {
        failed += 1;
        console.error(`  ❌ ${name} —— 内容不一致，请同步后再跑测试（node checkSync.mjs）。`);
    }
}

if (failed) {
    console.error(`checkSync 失败：${failed} 组不一致。`);
    process.exit(1);
}
console.log('checkSync 通过：所有对拍副本与正式文件同步。');

/**
 * 管道流动对拍 mock —— 字段白名单抽取器
 *
 * 把“真实图纸全量 dump”（含大量渲染元数据：locationPath/absoluteLocation/legendIcons/
 * boundingBox/…，占原文件 95%+ 行数）按分析/求值真正消费的字段白名单抽取为瘦身 fixture。
 *
 * 用法：
 *   node tools/minifyChart.mjs mock-raw/mockChartB.mjs mock/mockChartB.mjs
 *
 * 白名单依据（lineFlowAutoAnalysis.js / oracle.mjs / lineFlowEvaluator.js / runCompare.mjs 实际读取项）：
 * - chartData 顶层：仅保留 lineVos/passByVos/groupVos/equipmentNodeVos；
 * - 节点条目：id / compType / dataObject(白名单字段+items+infos) / anchor2EquipmentNodeList(叶子瘦身)；
 * - dataObject 白名单：id/classCode/objType/nodeId/localName/name/digitalDeliveryName/groupName + items[]（递归同白名单）+ infos{...}；
 * - anchor2EquipmentNodeList：任意嵌套，仅叶子节点保留 {dataObject(白名单), dataObjectId}；
 * - lineVos 条目：id / dataObject{objFrom,objTo,graphCode,relCode,reverse?,flag?} / dataObjectAll[]
 *   （记录保留 objFrom/objTo/graphCode/relCode/reverse/id + infos.coldStorageCondition）
 *   / from{hostId?,anchorCode?} / to{hostId?,anchorCode?} / passBys[]；
 * - 其余键一律丢弃。
 *
 * 语义一致性由 tools/verifyMinified.mjs 对“原始图 vs 瘦身图”做全量判定对拍保证；
 * 若日后分析逻辑读取了新字段，须扩充下方白名单并重跑本工具（原始图在 mock-raw/，不入库）。
 */
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..'); // flowcompare 根目录
const load = async p => {
    const mod = await import(pathToFileURL(p).href);
    return mod.chartData ?? mod.default ?? mod;
};

// 深拷贝保序：仅保留 keys 中存在的键（按原对象键序）
const pickKeys = (obj, keys) => {
    if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return undefined;
    const out = {};
    for (const k of Object.keys(obj)) {
        if (keys.includes(k)) out[k] = obj[k];
    }
    return out;
};

const NODE_OBJECT_KEYS = [
    'id',
    'classCode',
    'objType',
    'nodeId',
    'localName',
    'name',
    'digitalDeliveryName',
    'groupName',
    'items',
    'infos'
];

const pruneNodeDataObject = obj => {
    if (!obj || typeof obj !== 'object') return undefined;
    const out = pickKeys(obj, NODE_OBJECT_KEYS);
    if (Array.isArray(out.items)) {
        out.items = out.items.map(it => pruneNodeDataObject(it)).filter(Boolean);
    }
    if (out.infos && typeof out.infos === 'object') {
        out.infos = pickKeys(out.infos, ['coldStorageCondition']);
    }
    return out;
};

// anchor2EquipmentNodeList：任意嵌套；叶子（含 dataObject/dataObjectId）保留最少字段
const pruneAnchors = value => {
    if (Array.isArray(value)) return value.map(pruneAnchors);
    if (value && typeof value === 'object') {
        const hasDataObject = 'dataObject' in value;
        const hasDataObjectId = 'dataObjectId' in value;
        if (hasDataObject || hasDataObjectId) {
            const out = {};
            if (hasDataObject) out.dataObject = pruneNodeDataObject(value.dataObject);
            if (hasDataObjectId) out.dataObjectId = value.dataObjectId;
            return out;
        }
        const out = {};
        for (const [k, v] of Object.entries(value)) out[k] = pruneAnchors(v);
        return out;
    }
    return value;
};

const pruneNode = item => {
    const out = {};
    if ('id' in item) out.id = item.id;
    if ('compType' in item) out.compType = item.compType;
    if ('dataObject' in item) out.dataObject = pruneNodeDataObject(item.dataObject);
    if ('anchor2EquipmentNodeList' in item) out.anchor2EquipmentNodeList = pruneAnchors(item.anchor2EquipmentNodeList);
    return out;
};

const RECORD_KEYS = ['id', 'objFrom', 'objTo', 'graphCode', 'relCode', 'reverse'];
const LINE_DATAOBJECT_KEYS = [...RECORD_KEYS, 'flag', 'infos'];
const ENDPOINT_KEYS = ['hostId', 'anchorCode'];

const pruneLine = line => {
    const out = { id: line.id };
    if (line.dataObject) {
        const d = pickKeys(line.dataObject, LINE_DATAOBJECT_KEYS);
        if (d.infos && typeof d.infos === 'object') {
            d.infos = pickKeys(d.infos, ['coldStorageCondition']);
            if (!d.infos.coldStorageCondition) delete d.infos;
        }
        out.dataObject = d;
    }
    if (Array.isArray(line.dataObjectAll)) {
        out.dataObjectAll = line.dataObjectAll.map(rec => {
            const r = pickKeys(rec, RECORD_KEYS);
            if (rec.infos && typeof rec.infos === 'object') {
                const infos = pickKeys(rec.infos, ['coldStorageCondition']);
                if (infos.coldStorageCondition) r.infos = infos;
            }
            return r;
        });
    }
    if (Array.isArray(line.passBys)) out.passBys = [...line.passBys];
    if (line.from && typeof line.from === 'object') out.from = pickKeys(line.from, ENDPOINT_KEYS);
    if (line.to && typeof line.to === 'object') out.to = pickKeys(line.to, ENDPOINT_KEYS);
    return out;
};

const minifyChart = chart => {
    const out = {};
    for (const key of ['passByVos', 'groupVos', 'equipmentNodeVos', 'lineVos']) {
        if (!Array.isArray(chart[key])) continue;
        if (key === 'lineVos') out[key] = chart[key].map(pruneLine);
        else out[key] = chart[key].map(pruneNode);
    }
    return out;
};

const main = async () => {
    const [srcRel, outRel] = process.argv.slice(2);
    if (!srcRel || !outRel) {
        console.error('用法: node tools/minifyChart.mjs <原始mock.mjs> <输出mock.mjs>');
        process.exit(1);
    }
    const srcPath = join(root, srcRel);
    const outPath = join(root, outRel);
    if (!existsSync(srcPath)) {
        console.error(`源文件不存在: ${srcPath}`);
        process.exit(1);
    }

    const srcText = readFileSync(srcPath, 'utf8');
    const expectedDiffMatch = srcText.match(/export\s+const\s+expectedDiff\s*=\s*(\d+)/);
    const mod = await load(srcPath);

    const sha = createHash('sha256').update(srcText).digest('hex').slice(0, 16);

    // 保留源文件“开头的连续注释/空行块”作为说明（chartData 声明之前若有代码/导出，一律不保留）
    const leadingComments = srcText.match(/^(?:\s*\/\/[^\n]*\n|\s*\/\*[\s\S]*?\*\/\s*|\s*\n)*/);
    const headerComment = (leadingComments ? leadingComments[0] : '').trim();

    const generated = `/**
 * ⚠️ 本文件由 tools/minifyChart.mjs 自动生成（字段白名单瘦身），请勿手改。
 *   原始全量 dump: ${srcRel}（sha256:${sha}，本地 mock-raw/ 保留、不入库；历史版本可从 git 历史取回）
 *   重新生成/语义校验: 见 tools/verifyMinified.mjs 与 README。
 */
${headerComment ? `${headerComment}\n` : ''}const chartData = ${JSON.stringify(minifyChart(mod), null, 2)};

export default chartData;
export { chartData };
${expectedDiffMatch ? `export const expectedDiff = ${expectedDiffMatch[1]};\n` : ''}`;

    writeFileSync(outPath, generated);
    console.log(`✅ 已生成 ${outRel}（${Buffer.byteLength(generated, 'utf8')} bytes）`);
};

main().catch(e => {
    console.error(e);
    process.exit(1);
});

// 图数据 mock（回归锁）：规则2 方向过滤（isToA / isFromB）
// 本文件为手工构造的最小回归用例（非 dump 抽取，故 mock-raw/ 无对应原始图）。
//
// 场景：
//   S: 分水器A -- B（无公共泵 → 走规则2 兜底），默认方向 A→B（enableDir=F）
//   N1: A -- 泵P ，自身方向 A→P（“从 A 外流”的分支泵，不满足旧 isToA → 必须被过滤）
//   N2: 泵P2 -- A，自身方向 P2→A（“流入 A”的上游泵，满足 isToA → 应被采纳）
// 预期（修复后旧/新一致）：
//   - S 的候选泵只含 P2（N1 被方向过滤剔除）；
//   - “仅 P 开”S 不流；“仅 P2 开”S 流。
// 历史：此场景曾暴露新版 findRelPumpsWithRule2 缺失 isToA/isFromB 方向校验的差异
// （修复前 new 会把 P 也纳入候选 → 仅 P 开时 new=true 而 old=false）。
const node = (id, classCode) => ({
    dataObject: { id, classCode, objType: 'equipment', localName: `${id}-${classCode}` }
});

const chartData = {
    passByVos: [
        node('A', 'ACGEDB'),
        node('B', 'ACHCC'),
        node('P', 'ACCCOP'),
        node('P2', 'ACCCOP')
    ],
    groupVos: [],
    equipmentNodeVos: [],
    lineVos: [
        {
            id: 'S',
            dataObject: { objFrom: 'A', objTo: 'B', graphCode: 'ChillWaterLoop', relCode: 'Supply' },
            dataObjectAll: [{ objFrom: 'A', objTo: 'B', reverse: 'F' }]
        },
        {
            id: 'N1',
            dataObject: { objFrom: 'A', objTo: 'P', graphCode: 'ChillWaterLoop', relCode: 'Supply' },
            dataObjectAll: [{ objFrom: 'A', objTo: 'P', reverse: 'F' }]
        },
        {
            id: 'N2',
            dataObject: { objFrom: 'P2', objTo: 'A', graphCode: 'ChillWaterLoop', relCode: 'Supply' },
            dataObjectAll: [{ objFrom: 'P2', objTo: 'A', reverse: 'F' }]
        }
    ]
};

export default chartData;
export { chartData };

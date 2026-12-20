/**
 * ⚠️ 本文件由 tools/minifyChart.mjs 自动生成（字段白名单瘦身），请勿手改。
 *   原始全量 dump: mock-raw/mockChartI.mjs（sha256:e7ad581ce8bf07d9，本地 mock-raw/ 保留、不入库；历史版本可从 git 历史取回）
 *   重新生成/语义校验: 见 tools/verifyMinified.mjs 与 README。
 */
// 图数据 mock（探针）：组合 A —— 线携带“越界工况” coldStorageCondition=2.1（不在 1.1~1.5）
// 预期命中新旧口径差异（expectedDiff=2），见 mock 头注释与 runCompare.mjs 的 expectedDiff 判定。
//
// 图景（最小可控）：
//   P1(水泵 ACCCOP) --PA-- A1 --AB-- B1 --PB-- P1   （AB 为被测线，A1/B1 为普通设备）
//   - AB 线 dataObjectAll 携带 reverse='F' + coldStorageCondition=['2.1']（不在工况属性范围 1.1~1.5）
//   - 旧口径（oracle/根应用 useLineFlow）：hasOperatingCondition=false ⇒ “按无工况线正常染色”，
//     系统当前无工况(null)时仍按 isShouldFlow 判定 → 泵 P1 开启即可流；
//   - 新口径（lineFlowAutoAnalysis + evaluateLineFlow）：analyzeBuild 只按 operatingConditionValues
//     生成 '2.1' 一个 mode 的 ruleGroup，从不生成 DEFAULT rule；求值器在无工况(null)下查 DEFAULT 查不到
//     → rule undefined → needFlow=false，P1 开启也不流。
//
// 预期：NULL 轮下 AB 在 P1 开启的两张快照（all-open / only-P1-open）各命中 1 处 [DIFF]（old=true, new=false），
// 合计 diff=2；PA/PB（无工况线，规则齐全）应与旧口径一致。跑：
//   node runCompare.mjs mockChartI
// 语义确认/修复方向：若业务确认“越界工况线应视为无工况普通线”，则 analyzeBuild 应在
// hasOperatingCondition=false 时始终补 DEFAULT rule（见 review 结论四.3/组合A）。
const chartData = {
  "passByVos": [
    {
      "id": "node-P1",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "P1",
        "classCode": "ACCCOP",
        "objType": "equipment",
        "localName": "P1-ACCCOP"
      }
    },
    {
      "id": "node-A1",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "A1",
        "classCode": "ACHCC",
        "objType": "equipment",
        "localName": "A1-ACHCC"
      }
    },
    {
      "id": "node-B1",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "B1",
        "classCode": "ACGEET",
        "objType": "equipment",
        "localName": "B1-ACGEET"
      }
    }
  ],
  "groupVos": [],
  "equipmentNodeVos": [],
  "lineVos": [
    {
      "id": "PA",
      "dataObject": {
        "graphCode": "ProbeLoop",
        "relCode": "Supply",
        "objFrom": "P1",
        "objTo": "A1"
      },
      "from": {
        "hostId": "node-P1",
        "anchorCode": "R"
      },
      "to": {
        "hostId": "node-A1",
        "anchorCode": "L"
      }
    },
    {
      "id": "PB",
      "dataObject": {
        "graphCode": "ProbeLoop",
        "relCode": "Supply",
        "objFrom": "B1",
        "objTo": "P1"
      },
      "from": {
        "hostId": "node-B1",
        "anchorCode": "R"
      },
      "to": {
        "hostId": "node-P1",
        "anchorCode": "L"
      }
    },
    {
      "id": "AB",
      "dataObject": {
        "graphCode": "ProbeLoop",
        "relCode": "Supply",
        "objFrom": "A1",
        "objTo": "B1"
      },
      "dataObjectAll": [
        {
          "objFrom": "A1",
          "objTo": "B1",
          "graphCode": "ProbeLoop",
          "relCode": "Supply",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "2.1"
            ]
          }
        }
      ],
      "from": {
        "hostId": "node-A1",
        "anchorCode": "R"
      },
      "to": {
        "hostId": "node-B1",
        "anchorCode": "L"
      }
    }
  ]
};

export default chartData;
export { chartData };
export const expectedDiff = 2;

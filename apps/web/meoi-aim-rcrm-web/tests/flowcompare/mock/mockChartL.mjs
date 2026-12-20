/**
 * ⚠️ 本文件由 tools/minifyChart.mjs 自动生成（字段白名单瘦身），请勿手改。
 *   原始全量 dump: mock-raw/mockChartL.mjs（sha256:254009a3e8f48ef2，本地 mock-raw/ 保留、不入库；历史版本可从 git 历史取回）
 *   重新生成/语义校验: 见 tools/verifyMinified.mjs 与 README。
 */
// 图数据 mock（每份 chart 一个文件）：本文件只导出 chartData。
// mockChartL：真实图纸 dump（11 线 / 9 节点；ChillWaterLoop），含 1 条合法节点型水阀链路（H 类：旧逻辑不支持节点阀，runCompare 自动跳过）。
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
const chartData = {
  "passByVos": [],
  "groupVos": [],
  "equipmentNodeVos": [
    {
      "id": "00000000000000000000",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCCC",
        "localName": "冷机0911000",
        "id": "EqPj310107000920260911ACCCCC000",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000001",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCCC",
        "localName": "冷机0911001",
        "id": "EqPj310107000920260911ACCCCC001",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000069",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCCP",
        "localName": "冷冻水泵0911002",
        "id": "EqPj310107000920260911ACCCCP002",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000023",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACVVEO",
        "localName": "电动通断水阀0911000",
        "id": "EqPj310107000920260911ACVVEO000",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000024",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACVVEO",
        "localName": "电动通断水阀0911001",
        "id": "EqPj310107000920260911ACVVEO001",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000025",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCCP",
        "localName": "冷冻水泵0911000",
        "id": "EqPj310107000920260911ACCCCP000",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000026",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCCP",
        "localName": "冷冻水泵0911001",
        "id": "EqPj310107000920260911ACCCCP001",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000072",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACGEDB",
        "localName": "分水器0911000",
        "id": "EqPj310107000920260911ACGEDB000",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000076",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACGECL",
        "localName": "集水器0911000",
        "id": "EqPj310107000920260911ACGECL000",
        "objType": "equipment"
      },
      "anchor2EquipmentNodeList": {}
    }
  ],
  "lineVos": [
    {
      "id": "00000000000000000088",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "EqPj310107000920260911ACCCCC000",
        "objTo": "EqPj310107000920260911ACGEDB000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCC000",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACGEDB000",
          "id": "00000000000000000077",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000000",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000072",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000089",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "EqPj310107000920260911ACCCCC001",
        "objTo": "EqPj310107000920260911ACGEDB000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCC001",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACGEDB000",
          "id": "00000000000000000078",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000072",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000090",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACCCCP000",
        "objTo": "EqPj310107000920260911ACCCCC000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCP000",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACCCCC000",
          "id": "00000000000000000079",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000025",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000091",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACCCCP001",
        "objTo": "EqPj310107000920260911ACCCCC001"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCP001",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACCCCC001",
          "id": "00000000000000000080",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000026",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000092",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACCCCP002",
        "objTo": "EqPj310107000920260911ACVVEO000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCP002",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACVVEO000",
          "id": "00000000000000000081",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000069",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000023",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000093",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACCCCP002",
        "objTo": "EqPj310107000920260911ACVVEO001"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCP002",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACVVEO001",
          "id": "00000000000000000082",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000069",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000024",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000094",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACVVEO000",
        "objTo": "EqPj310107000920260911ACCCCC000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACVVEO000",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACCCCC000",
          "id": "00000000000000000083",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000023",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000095",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACVVEO001",
        "objTo": "EqPj310107000920260911ACCCCC001"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACVVEO001",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACCCCC001",
          "id": "00000000000000000084",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000024",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000096",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACGECL000",
        "objTo": "EqPj310107000920260911ACCCCP000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACGECL000",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACCCCP000",
          "id": "00000000000000000085",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000076",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000025",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000097",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACGECL000",
        "objTo": "EqPj310107000920260911ACCCCP001"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACGECL000",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACCCCP001",
          "id": "00000000000000000086",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000076",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000026",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000098",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "EqPj310107000920260911ACCCCP002",
        "objTo": "EqPj310107000920260911ACGECL000"
      },
      "dataObjectAll": [
        {
          "objFrom": "EqPj310107000920260911ACCCCP002",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "EqPj310107000920260911ACGECL000",
          "id": "00000000000000000087",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000069",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000076",
        "anchorCode": "L3"
      }
    }
  ]
};

export default chartData;
export { chartData };

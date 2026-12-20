/**
 * ⚠️ 本文件由 tools/minifyChart.mjs 自动生成（字段白名单瘦身），请勿手改。
 *   原始全量 dump: mock-raw/mockChartE.mjs（sha256:86f7c0edf3da9427，本地 mock-raw/ 保留、不入库；历史版本可从 git 历史取回）
 *   重新生成/语义校验: 见 tools/verifyMinified.mjs 与 README。
 */
// 图数据 mock（每份 chart 一个文件）：本文件只导出 chartData。
// 固定参数在 ./flowConfig.mjs 集中定义（仅一份），这里不再重复。
// IOT 真值不用手写 —— runCompare.mjs 根据图上对象 classCode 自动生成多组状态循环对拍。
//
// 图景（极简、有意义）：
//   L1: P1(泵) --无调节阀-- V_ON(通断阀 ACVVEO) 放线上 -- P2(泵)
//   端点 P1/P2 均为水泵(ACCCOP) → oracle isBothPump=true
//   线自身通断阀 V_ON(ACVVEO, 读 switchStatus)
//   无工况属性(coldStorageCondition 缺失) → 自动按 DEFAULT(null) 判定
//
// ⚠️ 占位样例；用真实 chartData 替换/追加。
const chartData = {
  "passByVos": [
    {
      "id": "00000000000000000547",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq9522457558ce4aee6427bd4da0be11906b6c673a73",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_40_DSY_F7_屋顶_2",
        "localName": "3#换热器二次侧阀门",
        "name": "蝶阀"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000550",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575587ca3e3e2d6bd4eb485d3febebe14876d",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_3_DSY_B3_锅炉房_1",
        "localName": "1#换热器二次侧阀门",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000553",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575582c0b8ff0bf5043b780fa83bc73ad1b91",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_1_DSY_B3_锅炉房_1",
        "localName": "2#换热器二次侧阀门",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000556",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq9522457558acd1287be8ed4354b25a7487cb1ca6c0",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_37_DSY_F7_屋顶_2",
        "localName": "4#换热器二次侧阀门",
        "name": "蝶阀"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000559",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq9522457558c7cdfa44ec55404e908e8623f309775b",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_39_DSY_F7_屋顶_2",
        "localName": "4#换热器一次侧阀门",
        "name": "蝶阀"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000562",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq9522457558d973fe0e45ae4c3b83538cb737c059b4",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_42_DSY_F7_屋顶_2",
        "localName": "3#换热器一次侧阀门",
        "name": "蝶阀"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000565",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575589f181c66af954566b6c314ede7edadaf",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_4_DSY_B3_锅炉房_1",
        "localName": "1#换热器一次侧阀门",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000568",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq952245755835e3b4fddcc447a0ad3a830c80a64885",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_2_DSY_B3_锅炉房_1",
        "localName": "2#换热器一次侧阀门",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000574",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq7480382824030b5bfbe4a94fbebb5ed3406330cec8",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_1_DSY_B2_车位区_15",
        "localName": "1#电动通断水阀",
        "name": "蝶阀"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000582",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq74803828240c5a82fa56034c21b182945497067e92",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_1_DSY_B1_空调机房_9",
        "localName": "4#电动通断水阀",
        "name": "蝶阀"
      },
      "anchor2EquipmentNodeList": {}
    }
  ],
  "groupVos": [],
  "equipmentNodeVos": [
    {
      "id": "00000000000000000224",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq7480382824b84f9d91deb04c90b3e601bb872e8d37",
        "objType": "equipment",
        "classCode": "ACGEET",
        "digitalDeliveryName": "膨胀水箱_1_DSY_RF_屋顶_5",
        "localName": "膨胀水箱",
        "name": "软化水箱RX-2 2"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000199",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a",
        "objType": "equipment",
        "classCode": "WSGEMH",
        "digitalDeliveryName": "市政接驳点_1_DSY_F1_后勤通道_2",
        "localName": "1#市政热力接驳点-供水",
        "name": "内衬塑镀锌钢管"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000200",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b",
        "objType": "equipment",
        "classCode": "WSGEMH",
        "digitalDeliveryName": "市政接驳点_2_DSY_F1_后勤通道_2",
        "localName": "1#市政热力接驳点-回水",
        "name": "内衬塑镀锌钢管"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000160",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
        "objType": "equipment",
        "classCode": "ACGEHE",
        "digitalDeliveryName": "空调换热器_4_DSY_B3_锅炉房_1",
        "localName": "1#市政换热器",
        "name": "15 Sq.m"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000161",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
        "objType": "equipment",
        "classCode": "ACGEHE",
        "digitalDeliveryName": "空调换热器_2_DSY_B3_锅炉房_1",
        "localName": "2#市政换热器",
        "name": "15 Sq.m"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000162",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
        "objType": "equipment",
        "classCode": "ACGEHE",
        "digitalDeliveryName": "空调换热器_3_DSY_B3_锅炉房_1",
        "localName": "3#市政换热器",
        "name": "15 Sq.m"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000163",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575586a66c85b489e4394afa5319245600a79",
        "objType": "equipment",
        "classCode": "ACGEHE",
        "digitalDeliveryName": "空调换热器_1_DSY_B3_锅炉房_1",
        "localName": "4#市政换热器",
        "name": "15 Sq.m"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000172",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
        "objType": "equipment",
        "classCode": "ACCHHP",
        "digitalDeliveryName": "供热水泵_4_DSY_B3_锅炉房_1",
        "localName": "1#市政供热水泵",
        "name": "DN40"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000173",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
        "objType": "equipment",
        "classCode": "ACCHHP",
        "digitalDeliveryName": "供热水泵_6_DSY_B3_锅炉房_1",
        "localName": "2#市政供热水泵",
        "name": "DN40"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000233",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq7480382824a3839bc7c88f473fa0ce70a790d3648a",
        "objType": "equipment",
        "classCode": "ACGEST",
        "digitalDeliveryName": "软化水箱_1_DSY_B3_制冷机房_1",
        "localName": "软化水箱",
        "name": "软化水箱RX"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000227",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq748038282407f79fc01ca04ef9ad2bcf988de4a95a",
        "localName": "1#补水泵",
        "name": "标准",
        "objType": "equipment",
        "classCode": "ACGEFP",
        "digitalDeliveryName": "补水泵_1_DSY_B3_制冷机房_1"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000228",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq74803828249e1a9e5407ef4e509e5c15210b11bd29",
        "localName": "2#补水泵",
        "name": "标准",
        "objType": "equipment",
        "classCode": "ACGEFP",
        "digitalDeliveryName": "补水泵_2_DSY_B3_制冷机房_1"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000202",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
        "objType": "equipment",
        "classCode": "ACGEDB",
        "digitalDeliveryName": "分水器_1_DSY_B3_制冷机房_1",
        "localName": "分水器",
        "name": "JS"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000218",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
        "localName": "集水器",
        "name": "JS",
        "objType": "equipment",
        "classCode": "ACGECL",
        "digitalDeliveryName": "集水器_1_DSY_B3_制冷机房_1"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000222",
      "compType": "packNode",
      "dataObject": {
        "localName": "空调控制分区 × 1",
        "items": [
          {
            "classCode": "ACZone",
            "localName": "大商业",
            "name": "空间-9LJBV",
            "id": "Sp952245755874e4bffa0022410b8190be9fdfbe7811",
            "objType": "space"
          }
        ]
      },
      "anchor2EquipmentNodeList": {}
    }
  ],
  "lineVos": [
    {
      "id": "00000000000000000328",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
        "objTo": "Eq95224575586a66c85b489e4394afa5319245600a79"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq95224575586a66c85b489e4394afa5319245600a79",
          "id": "00000000000000000234",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq9522457558acd1287be8ed4354b25a7487cb1ca6c0"
      ],
      "from": {
        "hostId": "00000000000000000173",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000163",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000329",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
        "objTo": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
          "id": "00000000000000000235",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq95224575587ca3e3e2d6bd4eb485d3febebe14876d"
      ],
      "from": {
        "hostId": "00000000000000000173",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000160",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000330",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
        "objTo": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
          "id": "00000000000000000236",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq9522457558ce4aee6427bd4da0be11906b6c673a73"
      ],
      "from": {
        "hostId": "00000000000000000173",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000162",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000331",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
        "objTo": "Eq95224575588f210a3619584e29ace69d93972e7d4f"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
          "id": "00000000000000000237",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq95224575582c0b8ff0bf5043b780fa83bc73ad1b91"
      ],
      "from": {
        "hostId": "00000000000000000173",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000161",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000332",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
        "objTo": "Eq95224575586a66c85b489e4394afa5319245600a79"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq95224575586a66c85b489e4394afa5319245600a79",
          "id": "00000000000000000238",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq9522457558acd1287be8ed4354b25a7487cb1ca6c0"
      ],
      "from": {
        "hostId": "00000000000000000172",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000163",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000333",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
        "objTo": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
          "id": "00000000000000000239",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq95224575587ca3e3e2d6bd4eb485d3febebe14876d"
      ],
      "from": {
        "hostId": "00000000000000000172",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000160",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000334",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
        "objTo": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
          "id": "00000000000000000240",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq9522457558ce4aee6427bd4da0be11906b6c673a73"
      ],
      "from": {
        "hostId": "00000000000000000172",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000162",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000335",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
        "objTo": "Eq95224575588f210a3619584e29ace69d93972e7d4f"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
          "id": "00000000000000000241",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq95224575582c0b8ff0bf5043b780fa83bc73ad1b91"
      ],
      "from": {
        "hostId": "00000000000000000172",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000161",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000000336",
      "dataObject": {
        "graphCode": "WCandWSNetwork",
        "relCode": "Bypass",
        "objFrom": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
        "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "relCode": "Bypass",
          "graphCode": "WCandWSNetwork",
          "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
          "id": "00000000000000000242",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000218",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000202",
        "anchorCode": "B3"
      }
    },
    {
      "id": "00000000000000000337",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq95224575586a66c85b489e4394afa5319245600a79",
        "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575586a66c85b489e4394afa5319245600a79",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
          "id": "00000000000000000243",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000163",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000202",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000338",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
        "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
          "id": "00000000000000000244",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000160",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000202",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000339",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
        "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
          "id": "00000000000000000245",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000162",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000202",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000340",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
        "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
          "id": "00000000000000000246",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000161",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000202",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000341",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
        "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575581260db825d1f468cab0c8eb6fe80aeaf",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "id": "00000000000000000247",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000173",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000218",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000342",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
        "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588037b2d25ff2428dbc1ff4a54ff98d72",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "id": "00000000000000000248",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000172",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000218",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000000343",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq95224575586a66c85b489e4394afa5319245600a79",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575586a66c85b489e4394afa5319245600a79",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a",
          "id": "00000000000000000249",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000163",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000199",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000344",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a",
          "id": "00000000000000000250",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000160",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000199",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000345",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a",
          "id": "00000000000000000251",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000162",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000199",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000346",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0a",
          "id": "00000000000000000252",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000161",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000199",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000347",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575586a66c85b489e4394afa5319245600a79",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575586a66c85b489e4394afa5319245600a79",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b",
          "id": "00000000000000000253",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq9522457558c7cdfa44ec55404e908e8623f309775b"
      ],
      "from": {
        "hostId": "00000000000000000163",
        "anchorCode": "L4"
      },
      "to": {
        "hostId": "00000000000000000200",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000348",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq9522457558f620ab87f969429fa2bd1b155dc252b4",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b",
          "id": "00000000000000000254",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq95224575589f181c66af954566b6c314ede7edadaf"
      ],
      "from": {
        "hostId": "00000000000000000160",
        "anchorCode": "L4"
      },
      "to": {
        "hostId": "00000000000000000200",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000349",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq9522457558a3c86d6a1f70416d958f0dc4558bd3ef",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b",
          "id": "00000000000000000255",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq9522457558d973fe0e45ae4c3b83538cb737c059b4"
      ],
      "from": {
        "hostId": "00000000000000000162",
        "anchorCode": "L4"
      },
      "to": {
        "hostId": "00000000000000000200",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000350",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
        "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq95224575588f210a3619584e29ace69d93972e7d4f",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824b68dd6d15dd34462b90c332330b90b0b",
          "id": "00000000000000000256",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq952245755835e3b4fddcc447a0ad3a830c80a64885"
      ],
      "from": {
        "hostId": "00000000000000000161",
        "anchorCode": "L4"
      },
      "to": {
        "hostId": "00000000000000000200",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000351",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Supply",
        "objFrom": "Sp952245755874e4bffa0022410b8190be9fdfbe7811",
        "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Sp952245755874e4bffa0022410b8190be9fdfbe7811",
          "relCode": "Supply",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq748038282447c14bfe3d3b406d9ec6ce6ea452f44b",
          "reverse": "T"
        }
      ],
      "passBys": [
        "Eq7480382824030b5bfbe4a94fbebb5ed3406330cec8"
      ],
      "from": {
        "hostId": "00000000000000000222",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000202",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000352",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Return",
        "objFrom": "Sp952245755874e4bffa0022410b8190be9fdfbe7811",
        "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Sp952245755874e4bffa0022410b8190be9fdfbe7811",
          "relCode": "Return",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "reverse": "T"
        }
      ],
      "passBys": [
        "Eq74803828240c5a82fa56034c21b182945497067e92"
      ],
      "from": {
        "hostId": "00000000000000000222",
        "anchorCode": "B3"
      },
      "to": {
        "hostId": "00000000000000000218",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000353",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Fill",
        "objFrom": "Eq748038282407f79fc01ca04ef9ad2bcf988de4a95a",
        "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq748038282407f79fc01ca04ef9ad2bcf988de4a95a",
          "relCode": "Fill",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "id": "00000000000000000321",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000227",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000218",
        "anchorCode": "L4"
      }
    },
    {
      "id": "00000000000000000354",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Fill",
        "objFrom": "Eq74803828249e1a9e5407ef4e509e5c15210b11bd29",
        "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq74803828249e1a9e5407ef4e509e5c15210b11bd29",
          "relCode": "Fill",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "id": "00000000000000000322",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000228",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000218",
        "anchorCode": "L4"
      }
    },
    {
      "id": "00000000000000000355",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Fill",
        "objFrom": "Eq748038282407f79fc01ca04ef9ad2bcf988de4a95a",
        "objTo": "Eq7480382824a3839bc7c88f473fa0ce70a790d3648a"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq748038282407f79fc01ca04ef9ad2bcf988de4a95a",
          "relCode": "Fill",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824a3839bc7c88f473fa0ce70a790d3648a",
          "id": "00000000000000000323",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000227",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000233",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000356",
      "dataObject": {
        "graphCode": "HeatWaterLoop",
        "relCode": "Fill",
        "objFrom": "Eq74803828249e1a9e5407ef4e509e5c15210b11bd29",
        "objTo": "Eq7480382824a3839bc7c88f473fa0ce70a790d3648a"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq74803828249e1a9e5407ef4e509e5c15210b11bd29",
          "relCode": "Fill",
          "graphCode": "HeatWaterLoop",
          "objTo": "Eq7480382824a3839bc7c88f473fa0ce70a790d3648a",
          "id": "00000000000000000324",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000228",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000233",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000000359",
      "dataObject": {
        "graphCode": "ExpansionWaterLoop",
        "relCode": "Expansion",
        "objFrom": "Eq7480382824b84f9d91deb04c90b3e601bb872e8d37",
        "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq7480382824b84f9d91deb04c90b3e601bb872e8d37",
          "relCode": "Expansion",
          "graphCode": "ExpansionWaterLoop",
          "objTo": "Eq74803828246ef87cb4793e4f97bf44206c2b2b8ffe",
          "id": "00000000000000000327",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000224",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000218",
        "anchorCode": "L2"
      }
    }
  ]
};

export default chartData;
export { chartData };

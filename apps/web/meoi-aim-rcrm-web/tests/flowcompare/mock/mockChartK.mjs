/**
 * ⚠️ 本文件由 tools/minifyChart.mjs 自动生成（字段白名单瘦身），请勿手改。
 *   原始全量 dump: mock-raw/mockChartK.mjs（sha256:77203ac0294cd142，本地 mock-raw/ 保留、不入库；历史版本可从 git 历史取回）
 *   重新生成/语义校验: 见 tools/verifyMinified.mjs 与 README。
 */
// 图数据 mock（每份 chart 一个文件）：本文件只导出 chartData。
// mockChartK：真实图纸 dump（56 线 / 23 节点 / 31 附件；CoolingWaterLoop·ChillWaterLoop·ModeGlycolLoop·MechForArch），无节点型水阀。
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
  "passByVos": [
    {
      "id": "00000000000000002435",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500024a1ae7ec194a44d3b08829a8f9f70c72",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_9_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器PHX-SR-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002436",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500020236eb8bf30d415ab31fa042a0567adf",
        "objType": "equipment",
        "classCode": "WESSFL",
        "digitalDeliveryName": "流量传感器_2_南区地下室_B3_制冷机房_2",
        "localName": "流量传感器_B3-2",
        "name": "流量传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002437",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq440305000252695204dae94798a4352993b4ac0dfd",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_11_南区地下室_B3_制冷机房_4",
        "localName": "水压表_B3-35",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002462",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002e533cf01b8eb4ed4950b7ad0134bf205",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_46_南区地下室_B3_制冷机房_2",
        "localName": "水压表_B3-98",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002483",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002e2f35c9e1b2141c09b120df1045fe0eb",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_44_南区地下室_B3_制冷机房_2",
        "localName": "水压表_B3-96",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002487",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002f0e44cc91ed54e47b1d64e386588e22d",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_13_南区地下室_B3_制冷机房_1",
        "localName": "温度传感器ICHBP-R-T1",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002491",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq440305000290678e4d049a4a87b00f8f898a3c2a1f",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_25_南区地下室_B3_制冷机房_2",
        "localName": "水压表_B3-61",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002494",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500027c70e977fea94e9fb96a931c820e3a23",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_21_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器HX-RS-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002495",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002e619928a518c4beaa7a5e5db5d760d2a",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_12_南区地下室_B3_制冷机房_2",
        "localName": "电动通断水阀_3662111",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002501",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002013d3c2b885e45bdaa33b8bced3f31f9",
        "objType": "equipment",
        "classCode": "WESSFL",
        "digitalDeliveryName": "流量传感器_1_南区地下室_B3_制冷机房_2",
        "localName": "流量传感器_B3-1",
        "name": "流量传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002505",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002dee2c8588e55466281de713d7a24a9de",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_38_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器PHX-PS-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002511",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500029030bb21ff414570a379e7842c687ee8",
        "objType": "equipment",
        "classCode": "WESSHS",
        "digitalDeliveryName": "热量表_6_南区地下室_B3_制冷机房_1",
        "localName": "热量传感器_B3-11",
        "name": "热量表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002512",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500028947d7fa58754997bcae9c31af5cc1a0",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_1_南区地下室_B3_制冷机房_1",
        "localName": "电动通断水阀_3663594",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002523",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002597f1f478a764f7b8e574222ed89eee6",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_41_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器ICHBP-R-T2",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002531",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500025d74414d9b374cc6adafb07c6d9113cd",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_8_南区地下室_B3_制冷机房_2",
        "localName": "电动通断水阀_3601524",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002536",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500027686159636d44168bbe3792ed9922ca9",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_19_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器PHX-PR-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002537",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002d727e797773c438a8eebe3fbb847788f",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_7_南区地下室_B3_制冷机房_2",
        "localName": "电动通断水阀_3580463",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002554",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002bcaa7e1db94640f4be122454c3823612",
        "objType": "equipment",
        "classCode": "WESSFL",
        "digitalDeliveryName": "流量传感器_1_南区地下室_B3_制冷机房_1",
        "localName": "流量传感器_B3-4",
        "name": "流量传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002555",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq440305000221f8c5ad99c14aeaaabe0c63511d6013",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_12_南区地下室_B3_制冷机房_1",
        "localName": "温度传感器ICHBP-S-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002569",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500020d2400c7387d4337a8c65ac35afb5322",
        "objType": "equipment",
        "classCode": "ACVVEO",
        "digitalDeliveryName": "电动通断水阀_1_南区地下室_B3_制冷机房_2",
        "localName": "电动通断水阀_3580220",
        "name": "标准"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002574",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500027c5ea5ad1d3d4ab39a83925e0eef22b9",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_23_南区地下室_B3_制冷机房_2",
        "localName": "水压表_B3-54",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002580",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002affc7a56351f40ae9f9dcb3a76e3e8b3",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_32_南区地下室_B3_制冷机房_2",
        "localName": "水压表_B3-73",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002581",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002f834f4e02e4a447dbeeb3b66c20d0c74",
        "objType": "equipment",
        "classCode": "WESSFL",
        "digitalDeliveryName": "流量传感器_4_南区地下室_B3_制冷机房_2",
        "localName": "流量传感器_B3-5",
        "name": "流量传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002589",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002627d3b2b89864aa8b518c01c078def7c",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_14_南区地下室_B3_制冷机房_4",
        "localName": "水压表_B3-42",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002590",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002625bd433235d4d598ce1a591fc15883f",
        "objType": "equipment",
        "classCode": "WESSFL",
        "digitalDeliveryName": "流量传感器_1_南区地下室_B3_制冷机房_4",
        "localName": "流量传感器_B3-3",
        "name": "流量传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002598",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq440305000208204832dd1442019e364af9511e8a3d",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_1_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器HX-PS-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002599",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500024e3d9103b42b48bc988581b5603658db",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_50_南区地下室_B3_制冷机房_2",
        "localName": "水压表_B3-32",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002605",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002deda7ad8fdf04f0d893bdecbb3641916",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_34_南区地下室_B3_制冷机房_4",
        "localName": "水压表_B3-91",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002608",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_12_南区地下室_B3_制冷机房_4",
        "localName": "温度传感器T56-S-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002611",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq44030500020da63514ddf440bbb26247a2442ea464",
        "objType": "equipment",
        "classCode": "WESSPM",
        "digitalDeliveryName": "水压表_3_南区地下室_B3_制冷机房_4",
        "localName": "水压表_B3-8",
        "name": "水压表"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000002625",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq4403050002a3cac314f10847c8b20fcddfa74c4999",
        "objType": "equipment",
        "classCode": "WESSTP",
        "digitalDeliveryName": "温度传感器_27_南区地下室_B3_制冷机房_2",
        "localName": "温度传感器PHX-SS-T",
        "name": "温度传感器"
      },
      "anchor2EquipmentNodeList": {}
    }
  ],
  "groupVos": [],
  "equipmentNodeVos": [
    {
      "id": "00000000000000000493",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACOTC",
        "digitalDeliveryName": "冷却塔控制组#1_7栋_F7_屋顶_2",
        "localName": "LQTKZZ-04",
        "id": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000311",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACOPC",
        "digitalDeliveryName": "冷却水泵控制组#1_南区地下室_B3_制冷机房_4",
        "localName": "LQKZZ-02",
        "name": "LQKZZ-02",
        "id": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000312",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACOPC",
        "digitalDeliveryName": "冷却水泵控制组#1_南区地下室_B3_制冷机房_2",
        "localName": "LQKZZ-03",
        "name": "LQKZZ-03",
        "id": "Eg440305000212de788ef7074fff80ef2b96da4aea9d",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000001",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCC",
        "localName": "离心式冷水机组控制组1-2",
        "id": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000002",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCC",
        "localName": "离心式冷水机组控制组3-7",
        "id": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000000",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCCC",
        "localName": "离心式冷水机组控制组冰1-3",
        "id": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000522",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCST",
        "localName": "蓄冷热槽控制组",
        "id": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000506",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCGP",
        "localName": "冷机用乙二醇泵组",
        "id": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000523",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCGP",
        "localName": "蓄冰槽用乙二醇泵组",
        "id": "Eg440305000286810e82270640a1914aef6093ad34fd",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000578",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACHCC",
        "digitalDeliveryName": "换热器控制组#7_南区地下室_B3_制冷机房_2",
        "localName": "HRKZZ-03",
        "id": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000579",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACHCC",
        "localName": "蓄冰槽用换热器组",
        "id": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000580",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_南区地下室_B3_制冷机房_2",
        "localName": "LDKZZ-08",
        "name": "LDKZZ-01",
        "id": "Eg4403050002a5da014c253e433b8f70a1999760c97d",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000581",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_南区地下室_B3_制冷机房_4",
        "localName": "LDKZZ-09",
        "name": "LDKZZ-02",
        "id": "Eg4403050002716edf5540444a0eb71f86333717692a",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000582",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#2_南区地下室_B3_制冷机房_4",
        "localName": "LDKZZ-10",
        "name": "LDKZZ-03",
        "id": "Eg440305000290e536a4d9dc44209bcd119f277b2508",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000250",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_北区地下室_LG_空调水泵房_2",
        "localName": "LDKZZ-01",
        "id": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000251",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_北区地下室_LG_空调水泵房_1",
        "localName": "LDKZZ-02",
        "id": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000252",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_南区地下室_B2_制冷机房_2",
        "localName": "LDKZZ-03",
        "id": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000253",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#2_南区地下室_B3_制冷机房_4",
        "localName": "LDKZZ-04",
        "id": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000254",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_南区地下室_B3_制冷机房_4",
        "localName": "LDKZZ-05",
        "id": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000255",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_南区地下室_B3_制冷机房_2",
        "localName": "LDKZZ-06",
        "id": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000256",
      "compType": "equipmentNode",
      "dataObject": {
        "classCode": "ACCPC",
        "digitalDeliveryName": "冷冻水泵控制组#1_南区地下室_B2_空调水泵房_1",
        "localName": "LDKZZ-07",
        "id": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
        "objType": "equipGroup"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000644",
      "compType": "equipmentNode",
      "dataObject": {
        "id": "Eq440305000245db928c971649979911a54de3179e50",
        "objType": "equipment",
        "classCode": "ACGECL",
        "digitalDeliveryName": "集水器_1_南区地下室_B3_制冷机房_4",
        "localName": "3468589集水器",
        "name": "ACGECL-集水器-14250x2400x3000"
      },
      "anchor2EquipmentNodeList": {}
    },
    {
      "id": "00000000000000000645",
      "compType": "packNode",
      "dataObject": {
        "localName": "空调控制分区 × 3",
        "items": [
          {
            "classCode": "ACZone",
            "localName": "空调控制分区1",
            "id": "Sp44030500026911ffe55eab4113885ed98d64b803b2",
            "objType": "space"
          },
          {
            "classCode": "ACZone",
            "localName": "空调控制分区2",
            "id": "Sp4403050002cf00505a34654e508926a33210f560b6",
            "objType": "space"
          },
          {
            "classCode": "ACZone",
            "localName": "空调控制分区3",
            "id": "Sp4403050002aa8edf14faa94332a0d23acbf77265f7",
            "objType": "space"
          }
        ]
      },
      "anchor2EquipmentNodeList": {}
    }
  ],
  "lineVos": [
    {
      "id": "00000000000000002046",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000212de788ef7074fff80ef2b96da4aea9d",
        "objTo": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000212de788ef7074fff80ef2b96da4aea9d",
          "relCode": "Supply",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000312",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000493",
        "anchorCode": "B3"
      }
    },
    {
      "id": "00000000000000002047",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
        "objTo": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
          "relCode": "Supply",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000311",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000493",
        "anchorCode": "B3"
      }
    },
    {
      "id": "00000000000000002048",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg4403050002716edf5540444a0eb71f86333717692a",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002716edf5540444a0eb71f86333717692a",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000581",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000002049",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg4403050002a5da014c253e433b8f70a1999760c97d",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002a5da014c253e433b8f70a1999760c97d",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq4403050002e533cf01b8eb4ed4950b7ad0134bf205"
      ],
      "from": {
        "hostId": "00000000000000000580",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000002050",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "objTo": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.1"
            ]
          }
        }
      ],
      "passBys": [
        "Eq4403050002013d3c2b885e45bdaa33b8bced3f31f9",
        "Eq44030500020d2400c7387d4337a8c65ac35afb5322",
        "Eq4403050002bcaa7e1db94640f4be122454c3823612",
        "Eq440305000221f8c5ad99c14aeaaabe0c63511d6013"
      ],
      "from": {
        "hostId": "00000000000000000000",
        "anchorCode": "R2"
      },
      "to": {
        "hostId": "00000000000000000522",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000002051",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
          "reverse": "T",
          "infos": {
            "coldStorageCondition": []
          }
        }
      ],
      "passBys": [
        "Eq44030500027c70e977fea94e9fb96a931c820e3a23",
        "Eq4403050002e619928a518c4beaa7a5e5db5d760d2a",
        "Eq4403050002597f1f478a764f7b8e574222ed89eee6",
        "Eq44030500029030bb21ff414570a379e7842c687ee8",
        "Eq44030500028947d7fa58754997bcae9c31af5cc1a0",
        "Eq440305000221f8c5ad99c14aeaaabe0c63511d6013",
        "Eq4403050002bcaa7e1db94640f4be122454c3823612",
        "Eq44030500020d2400c7387d4337a8c65ac35afb5322",
        "Eq4403050002013d3c2b885e45bdaa33b8bced3f31f9"
      ],
      "from": {
        "hostId": "00000000000000000579",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002052",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
          "reverse": "T",
          "infos": {
            "coldStorageCondition": [
              "1.4",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq44030500027686159636d44168bbe3792ed9922ca9",
        "Eq4403050002d727e797773c438a8eebe3fbb847788f",
        "Eq4403050002013d3c2b885e45bdaa33b8bced3f31f9"
      ],
      "from": {
        "hostId": "00000000000000000578",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002053",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg440305000286810e82270640a1914aef6093ad34fd",
        "objTo": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000286810e82270640a1914aef6093ad34fd",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.3",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq440305000290678e4d049a4a87b00f8f898a3c2a1f",
        "Eq4403050002bcaa7e1db94640f4be122454c3823612",
        "Eq440305000221f8c5ad99c14aeaaabe0c63511d6013"
      ],
      "from": {
        "hostId": "00000000000000000523",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000522",
        "anchorCode": "L3"
      }
    },
    {
      "id": "00000000000000002054",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
        "objTo": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.1"
            ]
          }
        }
      ],
      "passBys": [
        "Eq4403050002f0e44cc91ed54e47b1d64e386588e22d",
        "Eq4403050002597f1f478a764f7b8e574222ed89eee6",
        "Eq44030500025d74414d9b374cc6adafb07c6d9113cd",
        "Eq4403050002e2f35c9e1b2141c09b120df1045fe0eb"
      ],
      "from": {
        "hostId": "00000000000000000522",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000506",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002055",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
        "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.1",
              "1.4",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq44030500027c5ea5ad1d3d4ab39a83925e0eef22b9"
      ],
      "from": {
        "hostId": "00000000000000000506",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000002056",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "objTo": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg44030500028e6bf152f47f4e61ae530d166d539a77",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.4",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq4403050002dee2c8588e55466281de713d7a24a9de",
        "Eq4403050002e2f35c9e1b2141c09b120df1045fe0eb"
      ],
      "from": {
        "hostId": "00000000000000000578",
        "anchorCode": "L4"
      },
      "to": {
        "hostId": "00000000000000000506",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002057",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq440305000245db928c971649979911a54de3179e50",
        "objTo": "Eg4403050002716edf5540444a0eb71f86333717692a",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq440305000245db928c971649979911a54de3179e50",
          "reverse": "F",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg4403050002716edf5540444a0eb71f86333717692a"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000644",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000581",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002058",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq440305000245db928c971649979911a54de3179e50",
        "objTo": "Eg4403050002a5da014c253e433b8f70a1999760c97d",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq440305000245db928c971649979911a54de3179e50",
          "reverse": "F",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg4403050002a5da014c253e433b8f70a1999760c97d"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000644",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000580",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002059",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eq440305000245db928c971649979911a54de3179e50",
        "objTo": "Eg440305000290e536a4d9dc44209bcd119f277b2508",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eq440305000245db928c971649979911a54de3179e50",
          "reverse": "F",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000290e536a4d9dc44209bcd119f277b2508"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000644",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000582",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002060",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000212de788ef7074fff80ef2b96da4aea9d",
        "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000212de788ef7074fff80ef2b96da4aea9d",
          "relCode": "Supply",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq4403050002affc7a56351f40ae9f9dcb3a76e3e8b3",
        "Eq4403050002f834f4e02e4a447dbeeb3b66c20d0c74"
      ],
      "from": {
        "hostId": "00000000000000000312",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "L4"
      }
    },
    {
      "id": "00000000000000002061",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
          "relCode": "Supply",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq4403050002627d3b2b89864aa8b518c01c078def7c",
        "Eq4403050002625bd433235d4d598ce1a591fc15883f"
      ],
      "from": {
        "hostId": "00000000000000000311",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "L4"
      }
    },
    {
      "id": "00000000000000002062",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500024a7a0bccef3d43e5a843d07b275e74fc",
          "relCode": "Supply",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq4403050002627d3b2b89864aa8b518c01c078def7c",
        "Eq4403050002625bd433235d4d598ce1a591fc15883f"
      ],
      "from": {
        "hostId": "00000000000000000311",
        "anchorCode": "R3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "L4"
      }
    },
    {
      "id": "00000000000000002063",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "objTo": "Eg440305000286810e82270640a1914aef6093ad34fd",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg440305000286810e82270640a1914aef6093ad34fd",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.3",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq440305000208204832dd1442019e364af9511e8a3d",
        "Eq44030500024e3d9103b42b48bc988581b5603658db"
      ],
      "from": {
        "hostId": "00000000000000000579",
        "anchorCode": "L4"
      },
      "to": {
        "hostId": "00000000000000000523",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002064",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg4403050002716edf5540444a0eb71f86333717692a",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002716edf5540444a0eb71f86333717692a",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
          "reverse": "F"
        }
      ],
      "passBys": [
        "Eq440305000252695204dae94798a4352993b4ac0dfd",
        "Eq44030500020236eb8bf30d415ab31fa042a0567adf",
        "Eq44030500024a1ae7ec194a44d3b08829a8f9f70c72"
      ],
      "from": {
        "hostId": "00000000000000000581",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000002065",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg440305000290e536a4d9dc44209bcd119f277b2508",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000290e536a4d9dc44209bcd119f277b2508",
          "relCode": "Return",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
          "reverse": "F"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000582",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R4"
      }
    },
    {
      "id": "00000000000000002066",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "objTo": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg4403050002ec7df83cf09a4b1585fbf4560704ad39",
          "reverse": "T",
          "infos": {
            "coldStorageCondition": [
              "1.3",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq44030500027c70e977fea94e9fb96a931c820e3a23",
        "Eq4403050002e619928a518c4beaa7a5e5db5d760d2a",
        "Eq4403050002597f1f478a764f7b8e574222ed89eee6",
        "Eq4403050002f0e44cc91ed54e47b1d64e386588e22d"
      ],
      "from": {
        "hostId": "00000000000000000579",
        "anchorCode": "L2"
      },
      "to": {
        "hostId": "00000000000000000522",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002067",
      "dataObject": {
        "graphCode": "ModeGlycolLoop",
        "relCode": "Glycol",
        "objFrom": "Eg440305000286810e82270640a1914aef6093ad34fd",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000286810e82270640a1914aef6093ad34fd",
          "relCode": "Glycol",
          "graphCode": "ModeGlycolLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
          "reverse": "F",
          "infos": {
            "coldStorageCondition": [
              "1.3",
              "1.2"
            ]
          }
        }
      ],
      "passBys": [
        "Eq440305000290678e4d049a4a87b00f8f898a3c2a1f",
        "Eq4403050002bcaa7e1db94640f4be122454c3823612",
        "Eq440305000221f8c5ad99c14aeaaabe0c63511d6013",
        "Eq44030500028947d7fa58754997bcae9c31af5cc1a0",
        "Eq44030500029030bb21ff414570a379e7842c687ee8",
        "Eq4403050002597f1f478a764f7b8e574222ed89eee6",
        "Eq4403050002e619928a518c4beaa7a5e5db5d760d2a",
        "Eq44030500027c70e977fea94e9fb96a931c820e3a23"
      ],
      "from": {
        "hostId": "00000000000000000523",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "L2"
      }
    },
    {
      "id": "00000000000000002068",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000251",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002069",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000251",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002070",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea"
      ],
      "from": {
        "hostId": "00000000000000000256",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002071",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea"
      ],
      "from": {
        "hostId": "00000000000000000256",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002072",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [
        "Eq44030500020da63514ddf440bbb26247a2442ea464"
      ],
      "from": {
        "hostId": "00000000000000000254",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002073",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [
        "Eq44030500020da63514ddf440bbb26247a2442ea464"
      ],
      "from": {
        "hostId": "00000000000000000254",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002074",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea"
      ],
      "from": {
        "hostId": "00000000000000000252",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002075",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea"
      ],
      "from": {
        "hostId": "00000000000000000252",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002076",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000250",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002077",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000250",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002078",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000255",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002079",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000255",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002080",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845"
        }
      ],
      "passBys": [
        "Eq4403050002deda7ad8fdf04f0d893bdecbb3641916"
      ],
      "from": {
        "hostId": "00000000000000000253",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002081",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464"
        }
      ],
      "passBys": [
        "Eq4403050002deda7ad8fdf04f0d893bdecbb3641916"
      ],
      "from": {
        "hostId": "00000000000000000253",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002082",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000251",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002083",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000251",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002084",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000256",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002085",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500021b9c926900c042d5ac5dcbed69ca44c1",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000256",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002086",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq44030500020da63514ddf440bbb26247a2442ea464",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000254",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002087",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000267464dab9355486b87fcd92ca17c91d8",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq44030500020da63514ddf440bbb26247a2442ea464",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000254",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002088",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000252",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002089",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg440305000279c15f1dd45148d9be1f1e5ef2d2e9b5",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq44030500028bdb63d20a9e469b8ff8802ab85334ea",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000252",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002090",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000250",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002091",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000250",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002092",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000255",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002093",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg44030500029221e381a9224353862b7b0ee3d9c113",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000255",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002094",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
        "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg44030500028ce0eb0274034bba8eec792a2f2403f9"
        }
      ],
      "passBys": [
        "Eq4403050002deda7ad8fdf04f0d893bdecbb3641916",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000253",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000578",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002095",
      "dataObject": {
        "graphCode": "ChillWaterLoop",
        "relCode": "Supply",
        "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
        "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d",
          "reverse": "T",
          "relCode": "Supply",
          "graphCode": "ChillWaterLoop",
          "objTo": "Eg440305000231dfad75bff3466ebb08ea30e04d7032"
        }
      ],
      "passBys": [
        "Eq4403050002deda7ad8fdf04f0d893bdecbb3641916",
        "Eq4403050002a3cac314f10847c8b20fcddfa74c4999"
      ],
      "from": {
        "hostId": "00000000000000000253",
        "anchorCode": "L3"
      },
      "to": {
        "hostId": "00000000000000000579",
        "anchorCode": "R2"
      }
    },
    {
      "id": "00000000000000002096",
      "dataObject": {
        "graphCode": "MechForArch",
        "relCode": "Eq2Sp",
        "objFrom": "Sp44030500026911ffe55eab4113885ed98d64b803b2",
        "objTo": "Eg4403050002a1585ff0913e4d32ae522fdb5fcfa47d"
      },
      "passBys": [],
      "from": {
        "hostId": "00000000000000000645",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000253",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002097",
      "dataObject": {
        "graphCode": "MechForArch",
        "relCode": "Eq2Sp",
        "objFrom": "Sp4403050002cf00505a34654e508926a33210f560b6",
        "objTo": "Eg44030500028b322bd6b2e347c7a5325c41d15691b2"
      },
      "passBys": [],
      "from": {
        "hostId": "00000000000000000645",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000250",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002098",
      "dataObject": {
        "graphCode": "MechForArch",
        "relCode": "Eq2Sp",
        "objFrom": "Sp4403050002aa8edf14faa94332a0d23acbf77265f7",
        "objTo": "Eg44030500020d2dc37f87a8419a8b3d96dd6e8cae6c"
      },
      "passBys": [],
      "from": {
        "hostId": "00000000000000000645",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000251",
        "anchorCode": "R3"
      }
    },
    {
      "id": "00000000000000002099",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
        "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
          "relCode": "Return",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg440305000213cb5a6c5f8c4f0594885c6b221b6126",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000493",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000000",
        "anchorCode": "L2"
      }
    },
    {
      "id": "00000000000000002100",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
        "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
          "relCode": "Return",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg440305000201fe1960298d4cb4b22ed7f5fbfe5845",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000493",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000002",
        "anchorCode": "L2"
      }
    },
    {
      "id": "00000000000000002101",
      "dataObject": {
        "graphCode": "CoolingWaterLoop",
        "relCode": "Return",
        "objFrom": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
        "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
        "flag": "virtual"
      },
      "dataObjectAll": [
        {
          "objFrom": "Eg4403050002347a11d740d34275aa32e8f55849f0cf",
          "relCode": "Return",
          "graphCode": "CoolingWaterLoop",
          "objTo": "Eg44030500028a7c096124054f3285c3fdcc5071f464",
          "reverse": "T"
        }
      ],
      "passBys": [],
      "from": {
        "hostId": "00000000000000000493",
        "anchorCode": "T3"
      },
      "to": {
        "hostId": "00000000000000000001",
        "anchorCode": "L2"
      }
    }
  ]
};

export default chartData;
export { chartData };

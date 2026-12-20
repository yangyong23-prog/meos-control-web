/**
 * ⚠️ 本文件由 tools/minifyChart.mjs 自动生成（字段白名单瘦身），请勿手改。
 *   原始全量 dump: mock-raw/mockChartC.mjs（sha256:58e8388ac25d4b2d，本地 mock-raw/ 保留、不入库；历史版本可从 git 历史取回）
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
    passByVos: [
        {
            id: '00000000000000001554',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959043',
                objType: 'equipment',
                classCode: 'ACVVEJ',
                digitalDeliveryName: '电动调节水阀_3',
                localName: '高区1号板换冷冻水供水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001557',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959049',
                objType: 'equipment',
                classCode: 'ACVVEJ',
                digitalDeliveryName: '电动调节水阀_6',
                localName: '低区2号板换冷冻水供水管调节阀'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001560',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959047',
                objType: 'equipment',
                classCode: 'ACVVEJ',
                digitalDeliveryName: '电动调节水阀_5',
                localName: '低区1号板换冷冻水供水管调节阀'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001563',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_7',
                localName: '办公区中高区',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001566',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959045',
                objType: 'equipment',
                classCode: 'ACVVEJ',
                digitalDeliveryName: '电动调节水阀_4',
                localName: '高区2号板换冷冻水供水调节阀'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001569',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007d922b557cf0a4e22b4edefa897eefc36',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_8',
                localName: '办公区低区内区',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001572',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000756c90e73d19b4dc9951689da13b2cec2',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_6',
                localName: '办公区低区外区',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001579',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_7',
                localName: '办公区供水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001580',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000712e62bb757624a81a74c3053c7270e47',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_2',
                localName: '办公区供水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001633',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007799ca2df975148a8babd94563a667122',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_13',
                localName: '办公中、高区冷冻水回水管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001634',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007315dd3ea92a94c729073e2486119546e',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_6',
                localName: '办公中、高区冷冻水回水管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001727',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000719a0d5454c094f35ac2423149bbf454c',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_3',
                localName: '办公低区外区冷、热水回水管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001728',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007f99da2952690493dbb559e48b39790cc',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_23',
                localName: '办公低区外区冷、热水回水管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001773',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300070030bac84abd448e9f831ba77a076249',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_1',
                localName: '商业供水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001774',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007fa4dbd939b00493bb61656be73f142d3',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_20',
                localName: '商业供水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001783',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007921bbf5a9c8648c684bbd65df4d6ff5a',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_13',
                localName: '商业回水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001784',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007b2b3b3165766423aa532e4cfc17adf70',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_18',
                localName: '商业回水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001798',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007fba762d11a0b4913a2b18db02f8add86',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_5',
                localName: '商业北区空调水系统回水管热量表',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001810',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007a600343e62494bcf9f2acf0abd80c910',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_3',
                localName: '商业东区空调水系统回水管热量表',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001832',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007e4e78f7c79cc43c3b10dac596168fcc2',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_4',
                localName: '商业西区空调水系统回水管热量表',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001864',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300070f3911e1c15f4d6e829ac1e1ec798def',
                objType: 'equipment',
                classCode: 'WESSHS',
                digitalDeliveryName: '热量表_1',
                localName: '商业南区空调水系统回水管热量表',
                name: '热量表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001879',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959059',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_43',
                localName: '低区2号板换冷冻水回水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001882',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959061',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_44',
                localName: '低区1号板换冷冻水回水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001885',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959051',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_39',
                localName: '高区2号板换冷冻水回水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001888',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959053',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_40',
                localName: '高区1号板换冷冻水回水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001917',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300073c306755c2af4287b9810957ce6fe8bc',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_5',
                localName: '办公低区内区冷冻回水管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001918',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007be4d55c721d5442891fdabd1e5f9dfd8',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_16',
                localName: '办公低区内区冷冻水回水管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001950',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959065',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_46',
                localName: '低区1号板换冷冻水供水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001953',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959063',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_45',
                localName: '低区2号板换冷冻水供水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001956',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959057',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_42',
                localName: '高区1号板换冷冻水供水管阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001959',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072056653235199959055',
                objType: 'equipment',
                classCode: 'ACVVEO',
                digitalDeliveryName: '电动通断水阀_41',
                localName: '高区2号板换冷冻水供水阀门'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001966',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300073b24e54dbfdd4c5fb4903f2276ae2ba4',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_4',
                localName: '15楼高区板换冷冻水供水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001967',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300075f049c513220425fbab1cfd04723c2e5',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_9',
                localName: '15楼高区板换冷冻水供水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001983',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300079020fb9129fc43f782010a4ebcc2eae2',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_12',
                localName: '15楼中区板换冷冻水供水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001984',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300076beca531d47f4c9d9e8c4b39da4ba92f',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_11',
                localName: '15楼中区板换冷冻水供水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001998',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072a947270f56a4e0e967a9c59eded35ce',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_5',
                localName: '15楼高区板换冷冻水回水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000001999',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007f665f761a349458a98c2f224bc0f05b0',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_22',
                localName: '15楼高区板换冷冻水回水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000002014',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300074b86ca3de0a84e97bbde9be51ccb3561',
                objType: 'equipment',
                classCode: 'WESSTP',
                digitalDeliveryName: '温度传感器_8',
                localName: '15楼中区板换冷冻水回水主管温度',
                name: '温度传感器'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000002015',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300076b658cf2bffb4d73aa473260a37ead46',
                objType: 'equipment',
                classCode: 'WESSPM',
                digitalDeliveryName: '水压表_10',
                localName: '15楼中区板换冷冻水回水主管压力',
                name: '水压表'
            },
            anchor2EquipmentNodeList: {}
        }
    ],
    groupVos: [],
    equipmentNodeVos: [
        {
            id: '00000000000000000001',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000787ad0e80eb9c468a938c467986e0cd92',
                objType: 'equipment',
                classCode: 'ACGEDB',
                digitalDeliveryName: '分水器_6',
                localName: '总冷冻水分水器',
                name: 'ACGEDB-分水器-9接口-2900x720x1200'
            },
            anchor2EquipmentNodeList: {
                R3: {
                    '52f995ea9c17471fa7eaf60ad6acde71': [
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406611460098',
                                objType: 'equipment',
                                classCode: 'ACPPCS'
                            },
                            dataObjectId: 'Eq42010300072056638406611460098'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406619848706',
                                objType: 'equipment',
                                classCode: 'ACPPCS'
                            },
                            dataObjectId: 'Eq42010300072056638406619848706'
                        }
                    ],
                    '81d5c4ffbd1e4f718d07785d823a259c': []
                }
            }
        },
        {
            id: '00000000000000000506',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007d0a9b73e74544ecba762860e419e3f9c',
                objType: 'equipment',
                classCode: 'ACGECL',
                digitalDeliveryName: '集水器_5',
                localName: '总冷冻水集水器',
                name: 'ACGECL-集水器-9接口-2900x720x1200'
            },
            anchor2EquipmentNodeList: {
                R3: {
                    b668fe7239bb4b9fa52a27f2447b69ce: [
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406494019586',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406494019586'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406498213891',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406498213891'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406506602498',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406506602498'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406523379715',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406523379715'
                        }
                    ],
                    d3b21ce1d70e4eb995517022b562c1fc: []
                }
            }
        },
        {
            id: '00000000000000000015',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300070e858d99761e4503b3a31008b6115973',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_46',
                localName: '商业冷冻水二次泵1#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000016',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007e1462f958b464fc1939a6872d4f0c329',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_69',
                localName: '商业冷冻水二次泵2#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000017',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300074b37e3702eb54e4990cd6e5de82e3f01',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_53',
                localName: '商业冷冻水二次泵3#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000018',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300077e927562dfca4f0894eed3c8645e80c2',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_58',
                localName: '商业冷冻水二次泵4#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000025',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000770e540d9be624d639746aabe7849d983',
                objType: 'equipment',
                classCode: 'ACGEDB',
                digitalDeliveryName: '分水器_5',
                localName: '商业分水器',
                name: 'ACGEDB-分水器-9接口-2900x720x1200'
            },
            anchor2EquipmentNodeList: {
                R3: {
                    ce12fc16c73c491fb13a0d594de0f7c1: [
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406640820227',
                                objType: 'equipment',
                                classCode: 'ACPPCS'
                            },
                            dataObjectId: 'Eq42010300072056638406640820227'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406649208834',
                                objType: 'equipment',
                                classCode: 'ACPPCS'
                            },
                            dataObjectId: 'Eq42010300072056638406649208834'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406657597443',
                                objType: 'equipment',
                                classCode: 'ACPPCS'
                            },
                            dataObjectId: 'Eq42010300072056638406657597443'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406665986050',
                                objType: 'equipment',
                                classCode: 'ACPPCS'
                            },
                            dataObjectId: 'Eq42010300072056638406665986050'
                        }
                    ],
                    d3780c0641794ab4aed2d2117ce6e2be: []
                }
            }
        },
        {
            id: '00000000000000000042',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_5',
                localName: '商业东区',
                name: '空间-EAFUH',
                id: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000043',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_3',
                localName: '商业北区',
                name: '空间-3HH8Z',
                id: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000044',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_8',
                localName: '商业南区',
                name: '空间-KTXX1',
                id: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000045',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_7',
                localName: '商业西区',
                name: '空间-T63V8',
                id: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000020',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007d448442cbbd6404c952e44b4f3636114',
                objType: 'equipment',
                classCode: 'ACGECL',
                digitalDeliveryName: '集水器_6',
                localName: '商业集水器',
                name: 'ACGECL-集水器-9接口-2900x720x1200'
            },
            anchor2EquipmentNodeList: {
                R3: {
                    '20679c3ca0194b5b8e25cc52298deaf3': [
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406540156930',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406540156930'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406548545538',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406548545538'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406552739843',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406552739843'
                        },
                        {
                            dataObject: {
                                id: 'Eq42010300072056638406561128451',
                                objType: 'equipment',
                                classCode: 'ACPPCR'
                            },
                            dataObjectId: 'Eq42010300072056638406561128451'
                        }
                    ],
                    a09e25b535144f31855735315b89da5f: []
                }
            }
        },
        {
            id: '00000000000000000055',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_54',
                localName: '办公冷冻水二次泵1#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000056',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_50',
                localName: '办公冷冻水二次泵2#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000057',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_55',
                localName: '办公冷冻水二次泵3#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000058',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_45',
                localName: '办公冷冻水二次泵4#',
                name: 'DN40'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000077',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objType: 'equipment',
                classCode: 'ACGEHE',
                digitalDeliveryName: '换热器_10',
                localName: '办公中区冷冻水板换1#',
                name: '15 Sq.m'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000078',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objType: 'equipment',
                classCode: 'ACGEHE',
                digitalDeliveryName: '换热器_11',
                localName: '办公中区冷冻水板换2#',
                name: '15 Sq.m'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000093',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300079ddfda71f52643d281311ff246c6e376',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_62',
                localName: '中区冷冻泵1',
                name: 'ACCCCP-供冷冷冻水泵-卧式双吸-600x1700x800'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000094',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000743b2c64aed764ce187041854c0bff70c',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_52',
                localName: '中区冷冻泵2',
                name: 'ACCCCP-供冷冷冻水泵-卧式双吸-600x1700x800'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000095',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300078751c49119a849fbae5c2a44971bec35',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_60',
                localName: '中区冷冻泵3',
                name: 'ACCCCP-供冷冷冻水泵-卧式双吸-600x1700x800'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000079',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objType: 'equipment',
                classCode: 'ACGEHE',
                digitalDeliveryName: '换热器_12',
                localName: '办公高区冷冻水板换1#',
                name: '15 Sq.m'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000080',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objType: 'equipment',
                classCode: 'ACGEHE',
                digitalDeliveryName: '换热器_13',
                localName: '办公高区冷冻水板换2#',
                name: '15 Sq.m'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000096',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_63',
                localName: '高区冷冻泵1',
                name: 'ACCCCP-供冷冷冻水泵-卧式双吸-600x1700x800'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000097',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_59',
                localName: '高区冷冻泵2',
                name: 'ACCCCP-供冷冷冻水泵-卧式双吸-600x1700x800'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000098',
            compType: 'equipmentNode',
            dataObject: {
                id: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22',
                objType: 'equipment',
                classCode: 'ACCCCP',
                digitalDeliveryName: '冷冻水泵_49',
                localName: '高区冷冻泵3',
                name: 'ACCCCP-供冷冷冻水泵-卧式双吸-600x1700x800'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000196',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_2',
                localName: '办公低区内区',
                name: '空间-LUD5A',
                id: 'Sp4201030007afd5b072193b468889e94b056077e866',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000197',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_1',
                localName: '办公低区外区',
                name: '空间-ZK22T',
                id: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000195',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_6',
                localName: '办公中区',
                name: '空间-SG36U',
                id: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        },
        {
            id: '00000000000000000198',
            compType: 'equipmentNode',
            dataObject: {
                classCode: 'ACZone',
                digitalDeliveryName: '空调控制分区_4',
                localName: '办公高区',
                name: '空间-C3M39',
                id: 'Sp42010300074fc122396c5b407fba0284d787884074',
                objType: 'space'
            },
            anchor2EquipmentNodeList: {}
        }
    ],
    lineVos: [
        {
            id: '00000000000000000978',
            dataObject: {
                graphCode: 'WCandWSNetwork',
                relCode: 'Bypass',
                objFrom: 'Eq420103000787ad0e80eb9c468a938c467986e0cd92',
                objTo: 'Eq4201030007d0a9b73e74544ecba762860e419e3f9c'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000787ad0e80eb9c468a938c467986e0cd92',
                    relCode: 'Bypass',
                    graphCode: 'WCandWSNetwork',
                    objTo: 'Eq4201030007d0a9b73e74544ecba762860e419e3f9c',
                    id: '00000000000000000832',
                    reverse: 'F'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000001',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000506',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000979',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                objTo: 'Eq42010300072056638406611460098'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406611460098',
                    id: '00000000000000000857',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000058',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000491',
                anchorCode: 'R3:0/2'
            }
        },
        {
            id: '00000000000000000980',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                objTo: 'Eq42010300072056638406611460098'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406611460098',
                    id: '00000000000000000858',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000057',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000491',
                anchorCode: 'R3:0/2'
            }
        },
        {
            id: '00000000000000000981',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                objTo: 'Eq42010300072056638406611460098'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406611460098',
                    id: '00000000000000000859',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000055',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000491',
                anchorCode: 'R3:0/2'
            }
        },
        {
            id: '00000000000000000982',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                objTo: 'Eq42010300072056638406611460098'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406611460098',
                    id: '00000000000000000860',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000056',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000491',
                anchorCode: 'R3:0/2'
            }
        },
        {
            id: '00000000000000000983',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000756c90e73d19b4dc9951689da13b2cec2'
            ],
            from: {
                hostId: '00000000000000000058',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000197',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000984',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq4201030007d922b557cf0a4e22b4edefa897eefc36'
            ],
            from: {
                hostId: '00000000000000000058',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000196',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000985',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000756c90e73d19b4dc9951689da13b2cec2'
            ],
            from: {
                hostId: '00000000000000000056',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000197',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000986',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq4201030007d922b557cf0a4e22b4edefa897eefc36'
            ],
            from: {
                hostId: '00000000000000000056',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000196',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000987',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000756c90e73d19b4dc9951689da13b2cec2'
            ],
            from: {
                hostId: '00000000000000000055',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000197',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000988',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq4201030007d922b557cf0a4e22b4edefa897eefc36'
            ],
            from: {
                hostId: '00000000000000000055',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000196',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000989',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000756c90e73d19b4dc9951689da13b2cec2'
            ],
            from: {
                hostId: '00000000000000000057',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000197',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000990',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007afd5b072193b468889e94b056077e866',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq420103000747472b53880d4763bcc0ed252fcd583b',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq4201030007d922b557cf0a4e22b4edefa897eefc36'
            ],
            from: {
                hostId: '00000000000000000057',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000196',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000000991',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                objTo: 'Eq42010300072056638406506602498',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp42010300075424e75854734e0799f8bef1a1ace974',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406506602498',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq4201030007799ca2df975148a8babd94563a667122', 'Eq4201030007315dd3ea92a94c729073e2486119546e'],
            from: {
                hostId: '00000000000000000197',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000828',
                anchorCode: 'R3:3/4'
            }
        },
        {
            id: '00000000000000000992',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp4201030007afd5b072193b468889e94b056077e866',
                objTo: 'Eq42010300072056638406498213891',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp4201030007afd5b072193b468889e94b056077e866',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406498213891',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq420103000719a0d5454c094f35ac2423149bbf454c', 'Eq4201030007f99da2952690493dbb559e48b39790cc'],
            from: {
                hostId: '00000000000000000196',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000827',
                anchorCode: 'R3:2/4'
            }
        },
        {
            id: '00000000000000000993',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300074b37e3702eb54e4990cd6e5de82e3f01',
                objTo: 'Eq42010300072056638406619848706'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300074b37e3702eb54e4990cd6e5de82e3f01',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406619848706',
                    id: '00000000000000000899',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000017',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000492',
                anchorCode: 'R3:1/2'
            }
        },
        {
            id: '00000000000000000994',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300077e927562dfca4f0894eed3c8645e80c2',
                objTo: 'Eq42010300072056638406619848706'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300077e927562dfca4f0894eed3c8645e80c2',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406619848706',
                    id: '00000000000000000900',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000018',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000492',
                anchorCode: 'R3:1/2'
            }
        },
        {
            id: '00000000000000000995',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007e1462f958b464fc1939a6872d4f0c329',
                objTo: 'Eq42010300072056638406619848706'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007e1462f958b464fc1939a6872d4f0c329',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406619848706',
                    id: '00000000000000000901',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000016',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000492',
                anchorCode: 'R3:1/2'
            }
        },
        {
            id: '00000000000000000996',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300070e858d99761e4503b3a31008b6115973',
                objTo: 'Eq42010300072056638406619848706'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300070e858d99761e4503b3a31008b6115973',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406619848706',
                    id: '00000000000000000902',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000015',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000492',
                anchorCode: 'R3:1/2'
            }
        },
        {
            id: '00000000000000000997',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                objTo: 'Eq42010300074b37e3702eb54e4990cd6e5de82e3f01'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074b37e3702eb54e4990cd6e5de82e3f01',
                    id: '00000000000000000903',
                    reverse: 'T'
                }
            ],
            passBys: ['Eq42010300070030bac84abd448e9f831ba77a076249', 'Eq4201030007fa4dbd939b00493bb61656be73f142d3'],
            from: {
                hostId: '00000000000000000025',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000017',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000000998',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                objTo: 'Eq42010300077e927562dfca4f0894eed3c8645e80c2'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300077e927562dfca4f0894eed3c8645e80c2',
                    id: '00000000000000000904',
                    reverse: 'T'
                }
            ],
            passBys: ['Eq42010300070030bac84abd448e9f831ba77a076249', 'Eq4201030007fa4dbd939b00493bb61656be73f142d3'],
            from: {
                hostId: '00000000000000000025',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000018',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000000999',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                objTo: 'Eq4201030007e1462f958b464fc1939a6872d4f0c329'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq4201030007e1462f958b464fc1939a6872d4f0c329',
                    id: '00000000000000000905',
                    reverse: 'T'
                }
            ],
            passBys: ['Eq42010300070030bac84abd448e9f831ba77a076249', 'Eq4201030007fa4dbd939b00493bb61656be73f142d3'],
            from: {
                hostId: '00000000000000000025',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000016',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001000',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                objTo: 'Eq42010300070e858d99761e4503b3a31008b6115973'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000770e540d9be624d639746aabe7849d983',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300070e858d99761e4503b3a31008b6115973',
                    id: '00000000000000000906',
                    reverse: 'T'
                }
            ],
            passBys: ['Eq42010300070030bac84abd448e9f831ba77a076249', 'Eq4201030007fa4dbd939b00493bb61656be73f142d3'],
            from: {
                hostId: '00000000000000000025',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000015',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001001',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Eq4201030007d448442cbbd6404c952e44b4f3636114',
                objTo: 'Eq42010300072056638406523379715'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007d448442cbbd6404c952e44b4f3636114',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406523379715',
                    id: '00000000000000000907',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq4201030007921bbf5a9c8648c684bbd65df4d6ff5a', 'Eq4201030007b2b3b3165766423aa532e4cfc17adf70'],
            from: {
                hostId: '00000000000000000020',
                anchorCode: 'L3'
            },
            to: {
                hostId: '00000000000000000829',
                anchorCode: 'R3:0/4'
            }
        },
        {
            id: '00000000000000001002',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                objTo: 'Eq42010300072056638406540156930',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406540156930',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq4201030007fba762d11a0b4913a2b18db02f8add86'],
            from: {
                hostId: '00000000000000000043',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000046',
                anchorCode: 'R3:1/4'
            }
        },
        {
            id: '00000000000000001003',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                objTo: 'Eq42010300072056638406561128451',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406561128451',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq4201030007a600343e62494bcf9f2acf0abd80c910'],
            from: {
                hostId: '00000000000000000042',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000049',
                anchorCode: 'R3:0/4'
            }
        },
        {
            id: '00000000000000001004',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                objTo: 'Eq42010300072056638406548545538',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406548545538',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq4201030007e4e78f7c79cc43c3b10dac596168fcc2'],
            from: {
                hostId: '00000000000000000045',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000047',
                anchorCode: 'R3:3/4'
            }
        },
        {
            id: '00000000000000001005',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                objTo: 'Eq42010300072056638406552739843',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406552739843',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300070f3911e1c15f4d6e829ac1e1ec798def'],
            from: {
                hostId: '00000000000000000044',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000048',
                anchorCode: 'R3:2/4'
            }
        },
        {
            id: '00000000000000001006',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    id: '00000000000000000916',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959047',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000058',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001007',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    id: '00000000000000000917',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959049',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000058',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001008',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    id: '00000000000000000918',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959043',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000058',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001009',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300070c7857672a5a4628aba2c326dc367bde',
                    id: '00000000000000000919',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959045',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000058',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001010',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    id: '00000000000000000920',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959047',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000057',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001011',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    id: '00000000000000000921',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959049',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000057',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001012',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    id: '00000000000000000922',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959043',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000057',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001013',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e86ac1b35e2454099e036324e4f9024',
                    id: '00000000000000000923',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959045',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000057',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001014',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    id: '00000000000000000924',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959047',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000055',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001015',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    id: '00000000000000000925',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959049',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000055',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001016',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    id: '00000000000000000926',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959043',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000055',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001017',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300074e0772b0ac494c64bb82a557facef4e9',
                    id: '00000000000000000927',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959045',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000055',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001018',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    id: '00000000000000000928',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959047',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000056',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001019',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    id: '00000000000000000929',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959049',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000056',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001020',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    id: '00000000000000000930',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959043',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000056',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001021',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072b845abad1cf4957bca686c80e5bdca4',
                    id: '00000000000000000931',
                    reverse: 'T'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959045',
                'Eq42010300079a6f85e66cad459d8f7b3872fc47edd9',
                'Eq420103000712e62bb757624a81a74c3053c7270e47',
                'Eq420103000747472b53880d4763bcc0ed252fcd583b'
            ],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'L4'
            },
            to: {
                hostId: '00000000000000000056',
                anchorCode: 'R3'
            }
        },
        {
            id: '00000000000000001022',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300072056638406494019586'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406494019586',
                    id: '00000000000000000932',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959061',
                'Eq42010300073c306755c2af4287b9810957ce6fe8bc',
                'Eq4201030007be4d55c721d5442891fdabd1e5f9dfd8'
            ],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'L2'
            },
            to: {
                hostId: '00000000000000000826',
                anchorCode: 'R3:1/4'
            }
        },
        {
            id: '00000000000000001023',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300072056638406494019586'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406494019586',
                    id: '00000000000000000933',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959059',
                'Eq42010300073c306755c2af4287b9810957ce6fe8bc',
                'Eq4201030007be4d55c721d5442891fdabd1e5f9dfd8'
            ],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'L2'
            },
            to: {
                hostId: '00000000000000000826',
                anchorCode: 'R3:1/4'
            }
        },
        {
            id: '00000000000000001024',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq42010300072056638406494019586'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406494019586',
                    id: '00000000000000000934',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959053',
                'Eq42010300073c306755c2af4287b9810957ce6fe8bc',
                'Eq4201030007be4d55c721d5442891fdabd1e5f9dfd8'
            ],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'L2'
            },
            to: {
                hostId: '00000000000000000826',
                anchorCode: 'R3:1/4'
            }
        },
        {
            id: '00000000000000001025',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq42010300072056638406494019586'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300072056638406494019586',
                    id: '00000000000000000935',
                    reverse: 'F'
                }
            ],
            passBys: [
                'Eq42010300072056653235199959051',
                'Eq42010300073c306755c2af4287b9810957ce6fe8bc',
                'Eq4201030007be4d55c721d5442891fdabd1e5f9dfd8'
            ],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'L2'
            },
            to: {
                hostId: '00000000000000000826',
                anchorCode: 'R3:1/4'
            }
        },
        {
            id: '00000000000000001026',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300079ddfda71f52643d281311ff246c6e376'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300079ddfda71f52643d281311ff246c6e376',
                    id: '00000000000000000936',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959065'],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000093',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001027',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq42010300078751c49119a849fbae5c2a44971bec35'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300078751c49119a849fbae5c2a44971bec35',
                    id: '00000000000000000937',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959065'],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000095',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001028',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                objTo: 'Eq420103000743b2c64aed764ce187041854c0bff70c'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq420103000743b2c64aed764ce187041854c0bff70c',
                    id: '00000000000000000938',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959065'],
            from: {
                hostId: '00000000000000000077',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000094',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001029',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300079ddfda71f52643d281311ff246c6e376'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300079ddfda71f52643d281311ff246c6e376',
                    id: '00000000000000000939',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959063'],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000093',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001030',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq42010300078751c49119a849fbae5c2a44971bec35'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300078751c49119a849fbae5c2a44971bec35',
                    id: '00000000000000000940',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959063'],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000095',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001031',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                objTo: 'Eq420103000743b2c64aed764ce187041854c0bff70c'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq420103000743b2c64aed764ce187041854c0bff70c',
                    id: '00000000000000000941',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959063'],
            from: {
                hostId: '00000000000000000078',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000094',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001032',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22',
                    id: '00000000000000000942',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959057'],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000098',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001033',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650',
                    id: '00000000000000000943',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959057'],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000096',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001034',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                objTo: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69',
                    id: '00000000000000000944',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959057'],
            from: {
                hostId: '00000000000000000079',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000097',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001035',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22',
                    id: '00000000000000000945',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959055'],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000098',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001036',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650',
                    id: '00000000000000000946',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959055'],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000096',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001037',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                objTo: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69',
                    id: '00000000000000000947',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072056653235199959055'],
            from: {
                hostId: '00000000000000000080',
                anchorCode: 'R2'
            },
            to: {
                hostId: '00000000000000000097',
                anchorCode: 'L3'
            }
        },
        {
            id: '00000000000000001038',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22',
                objTo: 'Sp42010300074fc122396c5b407fba0284d787884074',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300071ded2f12e9a04d71841eab2b65811d22',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300074fc122396c5b407fba0284d787884074',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300073b24e54dbfdd4c5fb4903f2276ae2ba4', 'Eq42010300075f049c513220425fbab1cfd04723c2e5'],
            from: {
                hostId: '00000000000000000098',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000198',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001039',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq420103000743b2c64aed764ce187041854c0bff70c',
                objTo: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000743b2c64aed764ce187041854c0bff70c',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300079020fb9129fc43f782010a4ebcc2eae2', 'Eq42010300076beca531d47f4c9d9e8c4b39da4ba92f'],
            from: {
                hostId: '00000000000000000094',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000195',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001040',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69',
                objTo: 'Sp42010300074fc122396c5b407fba0284d787884074',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq420103000784217c1fed6b44c0aad1b731dbdc3c69',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300074fc122396c5b407fba0284d787884074',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300073b24e54dbfdd4c5fb4903f2276ae2ba4', 'Eq42010300075f049c513220425fbab1cfd04723c2e5'],
            from: {
                hostId: '00000000000000000097',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000198',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001041',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300078751c49119a849fbae5c2a44971bec35',
                objTo: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300078751c49119a849fbae5c2a44971bec35',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300079020fb9129fc43f782010a4ebcc2eae2', 'Eq42010300076beca531d47f4c9d9e8c4b39da4ba92f'],
            from: {
                hostId: '00000000000000000095',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000195',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001042',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300079ddfda71f52643d281311ff246c6e376',
                objTo: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300079ddfda71f52643d281311ff246c6e376',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300079020fb9129fc43f782010a4ebcc2eae2', 'Eq42010300076beca531d47f4c9d9e8c4b39da4ba92f'],
            from: {
                hostId: '00000000000000000093',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000195',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001043',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650',
                objTo: 'Sp42010300074fc122396c5b407fba0284d787884074',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq4201030007cf2964f2a3ef4a39ae6810f081b35650',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300074fc122396c5b407fba0284d787884074',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300073b24e54dbfdd4c5fb4903f2276ae2ba4', 'Eq42010300075f049c513220425fbab1cfd04723c2e5'],
            from: {
                hostId: '00000000000000000096',
                anchorCode: 'R3'
            },
            to: {
                hostId: '00000000000000000198',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001044',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp42010300074fc122396c5b407fba0284d787884074',
                objTo: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp42010300074fc122396c5b407fba0284d787884074',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq4201030007a0c7591deb1742d39d3deb0bcd73f579',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072a947270f56a4e0e967a9c59eded35ce', 'Eq4201030007f665f761a349458a98c2f224bc0f05b0'],
            from: {
                hostId: '00000000000000000198',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000079',
                anchorCode: 'R4'
            }
        },
        {
            id: '00000000000000001045',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp42010300074fc122396c5b407fba0284d787884074',
                objTo: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp42010300074fc122396c5b407fba0284d787884074',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq4201030007ad550f32a4154b969914003c085562ee',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300072a947270f56a4e0e967a9c59eded35ce', 'Eq4201030007f665f761a349458a98c2f224bc0f05b0'],
            from: {
                hostId: '00000000000000000198',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000080',
                anchorCode: 'R4'
            }
        },
        {
            id: '00000000000000001046',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                objTo: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300071b49bc95041f44248e28093782f0e394',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300074b86ca3de0a84e97bbde9be51ccb3561', 'Eq42010300076b658cf2bffb4d73aa473260a37ead46'],
            from: {
                hostId: '00000000000000000195',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000077',
                anchorCode: 'R4'
            }
        },
        {
            id: '00000000000000001047',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Return',
                objFrom: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                objTo: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Sp420103000753ecf8a83a594f2ead3fb89b709c1564',
                    relCode: 'Return',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Eq42010300076285e78ac0d24f2f97bc9b51069d4327',
                    reverse: 'F'
                }
            ],
            passBys: ['Eq42010300074b86ca3de0a84e97bbde9be51ccb3561', 'Eq42010300076b658cf2bffb4d73aa473260a37ead46'],
            from: {
                hostId: '00000000000000000195',
                anchorCode: 'B3'
            },
            to: {
                hostId: '00000000000000000078',
                anchorCode: 'R4'
            }
        },
        {
            id: '00000000000000001048',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406640820227',
                objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406640820227',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000051',
                anchorCode: 'R3:0/4'
            },
            to: {
                hostId: '00000000000000000044',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001049',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406640820227',
                objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406640820227',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000051',
                anchorCode: 'R3:0/4'
            },
            to: {
                hostId: '00000000000000000043',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001050',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406640820227',
                objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406640820227',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000051',
                anchorCode: 'R3:0/4'
            },
            to: {
                hostId: '00000000000000000045',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001051',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406640820227',
                objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406640820227',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000051',
                anchorCode: 'R3:0/4'
            },
            to: {
                hostId: '00000000000000000042',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001052',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406649208834',
                objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406649208834',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000052',
                anchorCode: 'R3:1/4'
            },
            to: {
                hostId: '00000000000000000044',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001053',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406649208834',
                objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406649208834',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000052',
                anchorCode: 'R3:1/4'
            },
            to: {
                hostId: '00000000000000000043',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001054',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406649208834',
                objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406649208834',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000052',
                anchorCode: 'R3:1/4'
            },
            to: {
                hostId: '00000000000000000045',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001055',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406649208834',
                objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406649208834',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000052',
                anchorCode: 'R3:1/4'
            },
            to: {
                hostId: '00000000000000000042',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001056',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406657597443',
                objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406657597443',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000053',
                anchorCode: 'R3:2/4'
            },
            to: {
                hostId: '00000000000000000044',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001057',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406657597443',
                objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406657597443',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000053',
                anchorCode: 'R3:2/4'
            },
            to: {
                hostId: '00000000000000000043',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001058',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406657597443',
                objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406657597443',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000053',
                anchorCode: 'R3:2/4'
            },
            to: {
                hostId: '00000000000000000045',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001059',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406657597443',
                objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406657597443',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000053',
                anchorCode: 'R3:2/4'
            },
            to: {
                hostId: '00000000000000000042',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001060',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406665986050',
                objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406665986050',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007cade65535ffb49878107e23aa1f3434a',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000054',
                anchorCode: 'R3:3/4'
            },
            to: {
                hostId: '00000000000000000044',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001061',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406665986050',
                objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406665986050',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300073a7cc36eb9574d51b60ec024f0f74300',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000054',
                anchorCode: 'R3:3/4'
            },
            to: {
                hostId: '00000000000000000043',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001062',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406665986050',
                objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406665986050',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp4201030007b12a63578c2d4bbd9dfacbcdf0f26e03',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000054',
                anchorCode: 'R3:3/4'
            },
            to: {
                hostId: '00000000000000000045',
                anchorCode: 'T3'
            }
        },
        {
            id: '00000000000000001063',
            dataObject: {
                graphCode: 'ChillWaterLoop',
                relCode: 'Supply',
                objFrom: 'Eq42010300072056638406665986050',
                objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                flag: 'virtual'
            },
            dataObjectAll: [
                {
                    objFrom: 'Eq42010300072056638406665986050',
                    relCode: 'Supply',
                    graphCode: 'ChillWaterLoop',
                    objTo: 'Sp42010300075322cdeaa93248f9a54765be0eb589da',
                    reverse: 'T'
                }
            ],
            passBys: [],
            from: {
                hostId: '00000000000000000054',
                anchorCode: 'R3:3/4'
            },
            to: {
                hostId: '00000000000000000042',
                anchorCode: 'T3'
            }
        }
    ]
};

export default chartData;
export { chartData };

import xplantindoorenvStore from '@/store/xplantindoorenv';

export const getFloorInfoByFloorId = floorId => {
    const allBuildingData = xplantindoorenvStore().buildingData;
    if (!floorId || !allBuildingData || !Array.isArray(allBuildingData)) return;

    const flattenFloors = allBuildingData.flatMap(building => {
        if (Array.isArray(building.floors) && building.floors.length > 0) {
            return building.floors.filter(floor => floor?.id === floorId);
        }
        return [];
    });
    return flattenFloors.length > 0 ? flattenFloors[0] : undefined;
};

export const additionalFloorInfo = (item, cachedFloorInfo) => {
    if (!item.floorId) {
        return;
    }
    if (!cachedFloorInfo[item.floorId]) {
        const floorInfo = getFloorInfoByFloorId(item.floorId);
        cachedFloorInfo[item.floorId] = floorInfo;

        item.floorLocalId = floorInfo?.localId;
    }
    const floorInfo = cachedFloorInfo[item.floorId];

    item.buildingId = floorInfo.buildingId;
    item.floorLocalId = floorInfo.localId;
    item.floorLocalName = floorInfo.localName ?? '--';
    item.floorElevation = floorInfo.floorElevation;
    item.floorSequenceId = floorInfo.floorSequenceId;
    item.height = floorInfo.height;
};

// 从空间对象里提取楼层数据(参考additionalFloorInfo)
export const extractFloorDataFromSpace = spaceObj => {
    return {
        id: spaceObj?.floorId,
        buildingId: spaceObj?.buildingId,
        localName: spaceObj?.floorLocalName,
        localId: spaceObj?.floorLocalId
    };
};

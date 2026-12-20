# 供冷开关设定弹窗 Radio 选项不显示问题

## 现象

空调冷源系统 → 运行控制 → 「供冷开关设定」→ 点击「设定」→ 弹窗（SetForm / m-popover）内只显示「供冷开关设定」标题文字，但不显示开关的 radio 选项（开启 / 关闭）。

## 涉及文件与链路

- `src/views/ACAC/right/controlBoard/Control.vue` — m-popover 受控渲染 SetForm
- `src/views/ACAC/components/setForm/index.vue` — `v-if="show"` 控制表单可见性
- `src/views/ACAC/components/setForm/RadioSet.vue` — 直接渲染 radio 的位置（问题点）
- `src/views/ACAC/hooks/useSetFormHook.js` — FormConfig / currentData / identifyLocalOrRemote
- `src/views/ACAC/hooks/useRightHook.js` — `setControlListData` 给 item 赋 `dataSource`
- `src/views/ACAC/hooks/config.js` — `FORM_CONFIG_FUN` 中 coolingSupplySwitchSet 的硬编码 dataSource
- `src/views/ACAC/hooks/useBaseHook.js` — `queryCodeDefines()`（不 await）拉取字典

## 数据来源

- `listScheduleInfoCodeDefine`（字典.json）：`data.ACAC` 中 `coolingSupplySwitchSet` 带有 `dataSource: [{code:"0",name:"关闭"},{code:"1",name:"开启"}]`
- `allControllerParameter`（控制信息.json）：返回的 item 中 **没有** `dataSource` 字段（只有 infoCode、setInfoCode、setValue、switchSetRecordList 等）

字典的 dataSource 优先级高于接口，见 `useRightHook.js` 第 263 行：

```javascript
item.dataSource = codeConfig?.dataSource || item?.dataSource || [];
```

## 根因

### 1. 竞态：字典未就绪时 dataSource 被固化成空数组

`queryCodeDefines()` 在 `useBaseHook` 的 setup 阶段被 **fire-and-forget 调用（不 await）**：

```javascript
queryCodeDefines(); // 无 await
```

而 `getControlListData` 在子组件 `useRightHook` 的 `onMounted` 中调用。两个异步请求的 Promise 回调（`codeDefine.value = rec` 与 `setControlListData(...)`）在 **microtask 队列** 中的精确执行顺序无法由浏览器 DevTools 的「overwrite（本地覆盖）」保证。

若在 `setControlListData` 运行时 `codeDefine.value` 仍是初始 `{}`：

```javascript
const codeConfig = codeDefine.value?.ACAC?.[item.infoCode] || {}; // → {}
item.dataSource = codeConfig?.dataSource || item?.dataSource || []; // → []（空数组）
```

`item.dataSource = []` 会固化到 controlListData 的 item 上；即便后续 `codeDefine` 更新，也不会回溯修改已处理的 item。

### 2. 致命一击：空数组 `[]` 是 truthy

`RadioSet.vue` 的 `dataSource` computed（第 42-49 行）用 `||` 做 fallback：

```javascript
if (props.data.infoCode === currentData.value.infoCode) {
    arr = currentData.value.dataSource || props.data.dataSource || [];
} else {
    arr = props.data.dataSource || currentData.value.dataSource || [];
}
return orderBy(arr, ['code'], ['desc']);
```

当 `currentData.value.dataSource` 为 `[]` 时，由于 **`[]` 为 truthy**，`[] || props.data.dataSource` 直接短路为 `[]`，永远不会回落到 `props.data.dataSource`（config.js 中硬编码的有效数组）。最终 `orderBy([], ...) → []`，radio 不渲染。

## 解决方案

### 方案 A（推荐，直接修复症状）：用 `.length` 判空替代 truthy 判断

`RadioSet.vue`：

```javascript
const dataSource = computed(() => {
    let arr = [];
    if (props.data.infoCode === currentData.value.infoCode) {
        arr = currentData.value.dataSource?.length ? currentData.value.dataSource : (props.data.dataSource || []);
    } else {
        arr = props.data.dataSource?.length ? props.data.dataSource : (currentData.value.dataSource || []);
    }
    return orderBy(arr, ['code'], ['desc']);
});
```

即使 `currentData.value.dataSource` 为 `[]`，也会回落到 `props.data.dataSource` 的硬编码有效数据。

### 方案 B（根治，消除竞态）：字典就绪后再处理控制数据

将 `queryCodeDefines()` 的调用改为 `await`，并在字典完成后再拉取控制列表；或对 `codeDefine` 加 watch，在其变化后重新执行 `setControlListData`，确保 dataSource 取到字典值。

## 验证方式

在 `RadioSet.vue` 的 `dataSource` computed 内临时打印：

```javascript
console.log('currentData.dataSource:', currentData.value.dataSource);
```

若为 `[]`，即命中上述根因。

## 备注

- DevTools 的接口 overwrite 只保证「响应内容」，无法保证两个异步请求回调的执行顺序，故 overwrite 后问题依旧。

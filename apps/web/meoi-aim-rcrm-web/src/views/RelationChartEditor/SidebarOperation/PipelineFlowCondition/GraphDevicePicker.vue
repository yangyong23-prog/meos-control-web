<template>
    <div
        class="graph-device-picker"
        :class="{ active, empty: !selectedOptions.length }"
        role="button"
        :aria-pressed="active"
        :aria-label="active ? '确定选择设备' : '开始选择设备'"
        tabindex="0"
        @click="emit('toggle')"
        @keydown.enter.prevent="emit('toggle')"
        @keydown.space.prevent="emit('toggle')"
    >
        <div v-if="selectedOptions.length" class="device-tags">
            <span
                v-for="option in selectedOptions"
                :key="option.value"
                class="device-tag"
                @mouseenter="emit('hover', option.value, true)"
                @mouseleave="emit('hover', option.value, false)"
            >
                <span class="device-tag-name" :title="option.label">{{ option.label }}</span>
                <button
                    class="device-tag-remove"
                    type="button"
                    :aria-label="`移除${option.label}`"
                    @click.stop="emit('remove', option.value)"
                >
                    ×
                </button>
            </span>
        </div>
        <div class="picker-action">
            <span>{{ active ? '确定' : '开始选择' }}</span>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
    modelValue: {
        type: Array,
        default: () => []
    },
    options: {
        type: Array,
        default: () => []
    },
    active: {
        type: Boolean,
        default: false
    }
});

const emit = defineEmits(['toggle', 'remove', 'hover']);

const selectedOptions = computed(() => {
    const optionMap = new Map(props.options.map(option => [option.value, option]));
    return props.modelValue.map(id => {
        return (
            optionMap.get(id) || {
                value: id,
                label: `已失效设备（${String(id).slice(-6)}）`
            }
        );
    });
});
</script>

<style lang="scss" scoped>
.graph-device-picker {
    min-height: 42px;
    padding: 8px;
    border: 1px solid #c4c9cf;
    border-radius: 4px;
    outline: none;
    background: #ffffff;
    cursor: pointer;
    transition: border-color 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
    &:hover,
    &:focus-visible {
        border-color: #7aaaf1;
    }
    &.active {
        border-color: #246fe5;
        box-shadow: 0 0 0 2px rgb(36 111 229 / 12%);
    }
    &.empty {
        display: flex;
        min-height: 40px;
        flex-direction: column;
        justify-content: center;
    }
}
.device-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
}
.device-tag {
    max-width: 100%;
    height: 26px;
    display: inline-flex;
    align-items: center;
    padding: 0 4px 0 8px;
    border: 1px solid #b9d2f5;
    border-radius: 3px;
    color: #174f9e;
    background: transparent;
    font-size: 14px;
    font-weight: 400;
    line-height: 24px;
    &:hover {
        border-color: #246fe5;
        background: transparent;
    }
}
.device-tag-name {
    max-width: 178px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.device-tag-remove {
    width: 18px;
    height: 18px;
    border: 0;
    padding: 0;
    margin-left: 2px;
    color: #626c78;
    background: transparent;
    cursor: pointer;
    font-size: 16px;
    line-height: 18px;
    &:hover {
        color: #d94b55;
    }
}
.picker-action {
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: 6px;
    color: #246fe5;
    font-size: 14px;
    font-weight: 400;
    line-height: 22px;
}
.empty .picker-action {
    margin-top: 0;
}
</style>

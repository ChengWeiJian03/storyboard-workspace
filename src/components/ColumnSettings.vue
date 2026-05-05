<template>
  <div class="grid gap-3">
    <div v-for="column in columns" :key="column.key" class="flex items-center justify-between rounded-lg border border-line p-3">
      <div>
        <strong>{{ labels[column.key] || column.label }}</strong>
        <p class="text-xs text-zinc-500">{{ column.system ? '系统列' : '自定义列' }} · {{ column.type }}</p>
      </div>
      <div class="flex items-center gap-2">
        <n-input v-model:value="draft[column.key]" size="small" class="w-28" />
        <n-button size="small" @click="$emit('rename', column.key, draft[column.key])">保存</n-button>
        <n-switch :value="!hidden.includes(column.key)" @update:value="$emit('toggle', column.key)" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, watchEffect } from 'vue';

const props = defineProps<{
  columns: Array<{ key: string; label: string; type: string; system?: boolean }>;
  labels: Record<string, string>;
  hidden: string[];
}>();

defineEmits<{
  rename: [key: string, label: string];
  toggle: [key: string];
}>();

const draft = reactive<Record<string, string>>({});

watchEffect(() => {
  props.columns.forEach(column => {
    draft[column.key] = props.labels[column.key] || column.label;
  });
});
</script>

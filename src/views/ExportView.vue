<template>
  <div class="grid gap-4 lg:grid-cols-[340px_1fr]">
    <section class="surface grid content-start gap-4 p-4">
      <h1 class="text-2xl font-black">导出设置</h1>
      <n-form>
        <n-form-item label="类型">
          <n-select v-model:value="form.type" :options="types" />
        </n-form-item>
        <n-form-item label="尺寸">
          <n-select v-model:value="form.size" :options="sizes" />
        </n-form-item>
        <n-form-item label="包含备注">
          <n-switch v-model:value="form.notes" />
        </n-form-item>
      </n-form>
      <button class="primary-button" @click="rendering = true">
        <RefreshCw class="h-4 w-4" />
        生成预览
      </button>
    </section>
    <section class="surface grid gap-4 p-5">
      <div class="flex items-center justify-between">
        <strong>预览</strong>
        <n-tag :type="rendering ? 'success' : 'default'">{{ rendering ? '已生成' : '待生成' }}</n-tag>
      </div>
      <div class="grid min-h-[420px] place-items-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-6">
        <div class="w-full max-w-2xl rounded bg-white p-8 shadow-sm">
          <h2 class="text-xl font-black">城市短片分镜导出</h2>
          <div class="mt-5 grid gap-3">
            <div v-for="shot in store.shots.slice(0, 3)" :key="shot.id" class="grid grid-cols-[96px_1fr] gap-3 border-b border-line pb-3">
              <div class="grid aspect-video place-items-center rounded bg-zinc-100 text-xs text-zinc-500">{{ shot.image }}</div>
              <div>
                <strong>镜头 {{ shot.no }} · {{ shot.lens }}</strong>
                <p class="mt-1 text-sm text-zinc-600">{{ shot.content }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex justify-end gap-2">
        <n-button @click="message.success('链接已复制')">复制链接</n-button>
        <n-button type="primary" @click="message.success('下载任务已创建')">下载</n-button>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useMessage } from 'naive-ui';
import { RefreshCw } from 'lucide-vue-next';
import { useWorkspaceStore } from '@/stores/workspace';

const store = useWorkspaceStore();
const message = useMessage();
const rendering = ref(false);
const form = reactive({ type: 'storyboard', size: 'A4', notes: true });
const types = [
  { label: '分镜', value: 'storyboard' },
  { label: '故事板', value: 'board' },
  { label: '拍摄计划', value: 'plan' },
  { label: '拍摄通告', value: 'sheet' },
];
const sizes = [
  { label: 'A4', value: 'A4' },
  { label: '特大', value: 'large' },
];
</script>

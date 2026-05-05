<template>
  <div class="grid gap-5">
    <div class="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
      <div>
        <h1 class="text-2xl font-black">拍摄通告</h1>
        <p class="muted mt-1">从拍摄计划生成演员通告、分组通告和其他日程。</p>
      </div>
      <button class="primary-button" @click="message.success('通告已创建')">
        <FilePlus2 class="h-4 w-4" />
        创建通告
      </button>
    </div>
    <section class="surface grid gap-6 p-6">
      <div class="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
        <div>
          <h2 class="text-2xl font-black">城市短片 A 组通告</h2>
          <p class="muted mt-1">2026-05-06 · 旧商业街 · 多云</p>
        </div>
        <n-tag type="success">已完善</n-tag>
      </div>
      <div class="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div v-for="item in meta" :key="item.label" class="rounded-lg bg-zinc-50 p-4">
          <strong>{{ item.label }}</strong>
          <p class="mt-2 text-zinc-600">{{ item.value }}</p>
        </div>
      </div>
      <n-alert type="warning" :bordered="false">学习版不会生成真实 PDF，导出会进入 mock 预览。</n-alert>
      <RouterLink class="primary-button w-fit" to="/exportNewV2/sheet/c1">
        <Download class="h-4 w-4" />
        导出通告
      </RouterLink>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useMessage } from 'naive-ui';
import { Download, FilePlus2 } from 'lucide-vue-next';

const message = useMessage();
const meta = [
  { label: '第一镜时间', value: '08:30' },
  { label: '导演', value: '导演组' },
  { label: '摄影', value: '摄影组' },
  { label: '制片', value: '制片组' },
  { label: '联系人', value: '小程 138****0000' },
  { label: '拍摄镜头', value: '1, 2, 4' },
];
</script>

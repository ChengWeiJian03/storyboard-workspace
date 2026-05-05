<template>
  <div class="grid gap-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-black">灵感板</h1>
        <p class="muted mt-1">收集画面参考、氛围图和场景素材。</p>
      </div>
      <button class="primary-button" @click="message.success('灵感板已创建')">
        <Plus class="h-4 w-4" />
        新建灵感板
      </button>
    </div>
    <div class="grid gap-4 md:grid-cols-3">
      <article v-for="(item, index) in items" :key="item" class="surface overflow-hidden">
        <div class="grid h-40 place-items-center" :class="covers[index]">
          <ImageIcon class="h-8 w-8 text-white/80" />
        </div>
        <div class="p-4">
          <strong>{{ item }}</strong>
          <p class="muted mt-1">{{ 8 + index * 3 }} 张参考</p>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useMessage } from 'naive-ui';
import { ImageIcon, Plus } from 'lucide-vue-next';

const message = useMessage();
const items = ['商业街光线', '雨夜反光', '角色造型'];
const covers = ['bg-emerald-600', 'bg-sky-700', 'bg-rose-500'];
</script>

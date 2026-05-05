<template>
  <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
    <article v-for="shot in store.shots" :key="shot.id" class="surface grid gap-3 p-3">
      <div class="grid aspect-video place-items-center rounded-lg bg-zinc-100 text-sm text-zinc-500">{{ shot.image }}</div>
      <div>
        <div class="flex items-center justify-between">
          <strong>镜头 {{ shot.no }}</strong>
          <n-tag size="small">{{ shot.scene }}</n-tag>
        </div>
        <p class="mt-2 text-sm leading-6 text-zinc-600">{{ shot.content }}</p>
      </div>
      <div class="flex flex-wrap gap-2">
        <span class="rounded-full bg-blue-50 px-2 py-1 text-xs text-blue-700">{{ shot.lens }}</span>
        <span class="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">{{ shot.move }}</span>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import { useWorkspaceStore } from '@/stores/workspace';

const store = useWorkspaceStore();
</script>

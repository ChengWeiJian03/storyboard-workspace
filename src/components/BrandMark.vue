<template>
  <div class="flex items-center gap-3">
    <div class="grid h-10 w-10 place-items-center rounded-lg bg-butter text-ink shadow-sm">
      <Clapperboard class="h-5 w-5" />
    </div>
    <div>
      <div class="text-base font-black leading-5">MediaStory</div>
      <div class="text-xs text-zinc-500">分镜协作台</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { Clapperboard } from 'lucide-vue-next';
</script>

<template>
  <article class="surface group grid gap-4 p-4 transition hover:-translate-y-0.5 hover:shadow-soft">
    <div class="flex items-center gap-3 rounded-lg bg-zinc-50 p-3">
      <div class="grid h-12 w-12 place-items-center rounded-lg bg-white text-ink shadow-sm">
        <component :is="projectIcon" class="h-6 w-6" />
      </div>
      <div class="min-w-0">
        <h3 class="truncate text-base font-bold">{{ project.title }}</h3>
        <p class="muted">{{ project.owner }} · {{ project.status }}</p>
      </div>
    </div>
    <div class="grid gap-2">
      <div class="flex justify-between text-sm text-zinc-500">
        <span>{{ project.shots }} 个镜头</span>
        <span>{{ project.members }} 位协作者</span>
      </div>
      <n-progress type="line" :percentage="project.progress" :height="6" :show-indicator="false" color="#19b394" />
    </div>
    <div class="flex items-center justify-between">
      <span class="text-xs text-zinc-500">更新于 {{ project.updated }}</span>
      <RouterLink class="primary-button" :to="`/detail/${project.id}`">
        进入
        <ArrowRight class="h-4 w-4" />
      </RouterLink>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ArrowRight, Briefcase, CloudRain, Film, Smartphone } from 'lucide-vue-next';
import type { Project } from '@/types';

const props = defineProps<{ project: Project }>();

const projectIcon = computed(() => ({
  film: Film,
  briefcase: Briefcase,
  'cloud-rain': CloudRain,
  smartphone: Smartphone,
}[props.project.icon] || Film));
</script>

<template>
  <div class="surface grid place-items-center px-6 py-16 text-center">
    <div class="grid max-w-sm gap-3">
      <component :is="displayIcon" class="mx-auto h-9 w-9 text-zinc-400" />
      <strong>{{ title }}</strong>
      <p class="muted">{{ description }}</p>
      <slot />
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue';
import { Inbox } from 'lucide-vue-next';

const props = defineProps<{
  title: string;
  description: string;
  icon?: Component;
}>();

const displayIcon = computed(() => props.icon || Inbox);
</script>

<template>
  <div class="min-h-screen bg-white">
    <header class="sticky top-0 z-30 grid min-h-14 grid-cols-[44px_1fr] items-center border-b border-line bg-white lg:grid-cols-[1fr_auto_1fr] lg:px-4">
      <div class="col-span-2 flex min-w-0 items-center lg:col-span-1">
        <button class="grid h-14 place-items-center" title="返回项目" @click="router.push('/')">
          <ChevronLeft class="h-5 w-5" />
        </button>
        <strong class="truncate px-2">{{ project?.title || '城市短片预演' }}</strong>
      </div>
      <nav class="col-span-2 flex justify-center overflow-x-auto border-t border-line lg:col-span-1 lg:border-t-0">
        <button v-for="item in tabs" :key="item.key" class="h-12 min-w-28 px-4 text-sm font-bold text-zinc-500 hover:bg-zinc-50" :class="{ 'bg-amber-50 text-ink': tab === item.key }" @click="tab = item.key">
          {{ item.label }}
        </button>
      </nav>
      <div class="hidden items-center justify-end gap-2 px-4 lg:flex">
        <n-tag type="success" size="small">在线 4</n-tag>
        <button class="tool-button" @click="message.info('协作邀请已复制')">
          <Users class="h-4 w-4" />
          协作
        </button>
        <button class="tool-button" @click="tab = 'export'">
          <Download class="h-4 w-4" />
          导出
        </button>
      </div>
    </header>
    <main class="p-4 lg:p-6">
      <ShotTable v-if="tab === 'storyboard'" />
      <StoryboardView v-else-if="tab === 'board'" />
      <ShotPlanView v-else-if="tab === 'shotplan'" />
      <CallSheetView v-else-if="tab === 'sheet'" />
      <MembersView v-else-if="tab === 'members'" />
      <ExportView v-else />
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMessage } from 'naive-ui';
import { ChevronLeft, Download, Users } from 'lucide-vue-next';
import ShotTable from '@/components/ShotTable.vue';
import { useWorkspaceStore } from '@/stores/workspace';
import StoryboardView from './StoryboardView.vue';
import ShotPlanView from './ShotPlanView.vue';
import CallSheetView from './CallSheetView.vue';
import MembersView from './MembersView.vue';
import ExportView from './ExportView.vue';

const route = useRoute();
const router = useRouter();
const message = useMessage();
const store = useWorkspaceStore();
const tab = ref('storyboard');
const projectId = computed(() => String(route.params.id || ''));
const project = computed(() => store.projects.find(item => item.id === projectId.value) || store.projects[0]);

watch(projectId, id => {
  store.setActiveProject(id);
}, { immediate: true });

const tabs = [
  { key: 'storyboard', label: '分镜制作' },
  { key: 'board', label: '故事板' },
  { key: 'shotplan', label: '拍摄计划' },
  { key: 'sheet', label: '拍摄通告' },
  { key: 'members', label: '成员' },
  { key: 'export', label: '导出' },
];
</script>

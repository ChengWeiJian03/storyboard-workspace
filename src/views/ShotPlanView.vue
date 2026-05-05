<template>
  <div class="grid gap-5">
    <div class="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
      <div>
        <h1 class="text-2xl font-black">拍摄计划</h1>
        <p class="muted mt-1">把镜头按日期、地点和天气组织成可执行的拍摄日程。</p>
      </div>
      <button class="primary-button" @click="showCreate = true">
        <Plus class="h-4 w-4" />
        新建计划
      </button>
    </div>
    <div class="grid gap-4 xl:grid-cols-[320px_1fr]">
      <section class="grid gap-3">
        <div class="surface border-amber-200 bg-amber-50 p-4">
          <strong>未规划镜头</strong>
          <p class="muted mt-1">镜头 5、6 可加入计划</p>
        </div>
        <div v-for="schedule in store.schedules" :key="schedule.id" class="surface p-4">
          <strong>{{ schedule.title }}</strong>
          <p class="muted mt-1">{{ schedule.time }} · {{ schedule.location }}</p>
        </div>
      </section>
      <section class="overflow-auto">
        <div class="grid min-w-[760px] grid-cols-3 gap-4">
          <div v-for="schedule in store.schedules" :key="schedule.id" class="surface min-h-[420px] p-4">
            <div class="flex items-start justify-between">
              <div>
                <h3 class="font-black">{{ schedule.title }}</h3>
                <p class="muted">{{ schedule.location }} · {{ schedule.weather }}</p>
              </div>
              <CalendarDays class="h-5 w-5 text-zinc-400" />
            </div>
            <div class="mt-4 grid gap-3">
              <div v-for="shot in scheduledShots(schedule.shotIds)" :key="shot.id" class="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">
                <strong>镜头 {{ shot.no }}</strong>
                <p class="mt-1 line-clamp-2 text-sm text-zinc-600">{{ shot.content }}</p>
              </div>
            </div>
          </div>
          <div class="surface min-h-[420px] p-4">
            <h3 class="font-black">未规划镜头</h3>
            <div class="mt-4 grid gap-3">
              <div class="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">镜头 5 · 全景</div>
              <div class="rounded-lg border border-dashed border-zinc-300 bg-zinc-50 p-3">镜头 6 · 特写</div>
            </div>
          </div>
        </div>
      </section>
    </div>
    <n-modal v-model:show="showCreate" preset="card" title="新建拍摄计划" class="max-w-lg">
      <n-input placeholder="计划名称" />
      <n-input class="mt-3" placeholder="地点" />
      <template #footer>
        <div class="flex justify-end">
          <n-button type="primary" @click="showCreate = false">创建</n-button>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { CalendarDays, Plus } from 'lucide-vue-next';
import { useWorkspaceStore } from '@/stores/workspace';

const store = useWorkspaceStore();
const showCreate = ref(false);

function scheduledShots(ids: string[]) {
  return store.shots.filter(shot => ids.includes(shot.id));
}
</script>

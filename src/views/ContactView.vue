<template>
  <div class="grid gap-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-black">联系人</h1>
        <p class="muted mt-1">按职能组管理常用成员。</p>
      </div>
      <button class="primary-button" @click="showAdd = true">
        <UserPlus class="h-4 w-4" />
        添加联系人
      </button>
    </div>
    <div class="grid gap-4 md:grid-cols-3">
      <article v-for="group in store.contacts" :key="group.id" class="surface p-4">
        <div class="flex items-center justify-between">
          <strong>{{ group.name }}</strong>
          <n-tag size="small" :type="group.role === '可编辑' ? 'success' : 'default'">{{ group.role }}</n-tag>
        </div>
        <p class="muted mt-2">{{ group.count }} 位成员</p>
      </article>
    </div>
    <n-modal v-model:show="showAdd" preset="card" title="添加联系人" class="max-w-lg">
      <n-input placeholder="输入完整手机号添加外部联系人" />
      <template #footer>
        <div class="flex justify-end">
          <n-button type="primary" @click="showAdd = false">添加</n-button>
        </div>
      </template>
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { UserPlus } from 'lucide-vue-next';
import { useWorkspaceStore } from '@/stores/workspace';

const store = useWorkspaceStore();
const showAdd = ref(false);
</script>

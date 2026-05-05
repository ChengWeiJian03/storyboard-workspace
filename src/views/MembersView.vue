<template>
  <div class="grid gap-4">
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-black">项目成员</h1>
        <p class="muted mt-1">管理协作者角色和查看权限。</p>
      </div>
      <button class="primary-button" @click="showInvite = true">
        <UserPlus class="h-4 w-4" />
        添加协作者
      </button>
    </div>
    <div class="grid gap-3 md:grid-cols-3">
      <article v-for="group in store.contacts" :key="group.id" class="surface p-4">
        <strong>{{ group.name }}</strong>
        <p class="muted mt-1">{{ group.count }} 人 · {{ group.role }}</p>
      </article>
    </div>
    <n-modal v-model:show="showInvite" preset="card" title="添加协作者" class="max-w-lg">
      <n-input placeholder="输入用户名或手机号搜索用户" />
      <n-alert class="mt-3" type="info" :bordered="false">专业版用户可以协作编辑项目。</n-alert>
      <template #footer>
        <div class="flex justify-end">
          <n-button type="primary" @click="showInvite = false">发送邀请</n-button>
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
const showInvite = ref(false);
</script>

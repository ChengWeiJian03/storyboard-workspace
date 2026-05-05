<template>
  <div class="grid gap-5">
    <div class="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
      <div>
        <h1 class="text-2xl font-black">个人空间</h1>
        <p class="muted mt-1">按项目、协作组和回收站组织前期资料。</p>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <n-input v-model:value="store.query" class="w-full sm:w-72" placeholder="搜索项目名">
          <template #prefix><Search class="h-4 w-4" /></template>
        </n-input>
        <n-button @click="showTrash = true">回收站</n-button>
        <button class="primary-button" @click="showCreate = true">
          <Plus class="h-4 w-4" />
          新建
        </button>
      </div>
    </div>

    <div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
      <ProjectCard v-for="project in store.filteredProjects" :key="project.id" :project="project" />
    </div>

    <n-modal v-model:show="showCreate" preset="card" title="新建项目" class="max-w-lg">
      <n-form :model="form">
        <n-form-item label="项目名称">
          <n-input v-model:value="form.title" placeholder="未命名项目" />
        </n-form-item>
        <n-form-item label="画幅">
          <n-radio-group v-model:value="form.aspect">
            <n-radio-button value="16:9">16:9</n-radio-button>
            <n-radio-button value="9:16">9:16</n-radio-button>
            <n-radio-button value="1:1">1:1</n-radio-button>
          </n-radio-group>
        </n-form-item>
      </n-form>
      <template #footer>
        <div class="flex justify-end gap-2">
          <n-button @click="showCreate = false">取消</n-button>
          <n-button type="primary" @click="createProject">创建</n-button>
        </div>
      </template>
    </n-modal>

    <n-modal v-model:show="showTrash" preset="card" title="回收站" class="max-w-lg">
      <EmptyState title="回收站为空" description="删除的项目会先进入这里，方便恢复。" />
    </n-modal>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useMessage } from 'naive-ui';
import { Plus, Search } from 'lucide-vue-next';
import EmptyState from '@/components/EmptyState.vue';
import ProjectCard from '@/components/ProjectCard.vue';
import { projectSchema } from '@/lib/schemas';
import { useWorkspaceStore } from '@/stores/workspace';

const store = useWorkspaceStore();
const message = useMessage();
const showCreate = ref(false);
const showTrash = ref(false);
const form = reactive({ title: '', aspect: '16:9' as '16:9' | '9:16' | '1:1' });

function createProject() {
  const parsed = projectSchema.safeParse(form);
  if (!parsed.success) {
    message.error(parsed.error.issues[0].message);
    return;
  }
  store.createProject(parsed.data.title, parsed.data.aspect);
  showCreate.value = false;
  message.success('项目创建成功');
}
</script>

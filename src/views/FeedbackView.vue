<template>
  <div class="grid gap-4 lg:grid-cols-[420px_1fr]">
    <form class="surface grid gap-4 p-4" @submit.prevent="submit">
      <h1 class="text-2xl font-black">提交反馈</h1>
      <n-select v-model:value="form.type" :options="types" />
      <n-input v-model:value="form.content" type="textarea" placeholder="请尽可能详细地描述你的问题" />
      <button class="primary-button" type="submit">
        <Send class="h-4 w-4" />
        提交
      </button>
    </form>
    <section class="surface p-4">
      <h2 class="font-black">反馈历史</h2>
      <div class="mt-4 rounded-lg bg-zinc-50 p-4">
        <strong>官方反馈</strong>
        <p class="muted mt-1">我们已经收到你的反馈，感谢参与。</p>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue';
import { useMessage } from 'naive-ui';
import { Send } from 'lucide-vue-next';
import { feedbackSchema } from '@/lib/schemas';

const message = useMessage();
const form = reactive({ type: '产品建议', content: '' });
const types = [
  { label: '产品建议', value: '产品建议' },
  { label: '无法使用', value: '无法使用' },
  { label: '导出异常', value: '导出异常' },
];

function submit() {
  const parsed = feedbackSchema.safeParse(form);
  if (!parsed.success) {
    message.error(parsed.error.issues[0].message);
    return;
  }
  message.success('我们已经收到你的反馈');
  form.content = '';
}
</script>

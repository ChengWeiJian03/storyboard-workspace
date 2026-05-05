<template>
  <main class="grid min-h-screen bg-white lg:grid-cols-[minmax(380px,46%)_1fr]">
    <section class="flex min-h-[360px] flex-col justify-between bg-[linear-gradient(145deg,#fff1b8,#edf3f7_58%,#eef6f1)] p-8 lg:p-14">
      <BrandMark />
      <div class="grid max-w-2xl gap-6">
        <div>
          <h1 class="max-w-xl text-4xl font-black leading-tight text-ink">从脚本到拍摄通告，一张表完成前期协作</h1>
          <p class="mt-4 text-base text-zinc-600">重新实现的 Vue 3 工作台，保留原有学习版功能，并补上现代化表格、列设置、拖拽排期和本地协作状态。</p>
        </div>
        <div class="surface grid max-w-lg gap-4 p-4">
          <div class="flex items-center justify-between">
            <strong>今日分镜</strong>
            <span class="rounded-full bg-emerald-50 px-2 py-1 text-xs text-emerald-700">4 人在线</span>
          </div>
          <div class="grid grid-cols-3 gap-3">
            <div v-for="item in ['清晨街道', '手机特写', '天桥回望']" :key="item" class="grid aspect-video place-items-center rounded-lg bg-zinc-100 text-xs text-zinc-500">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
      <p class="text-sm text-zinc-500">项目协作 · 分镜表格 · 拍摄计划 · 通告导出</p>
    </section>

    <section class="grid place-items-center p-6">
      <n-form ref="formRef" class="w-full max-w-sm" :model="form" :rules="rules" @submit.prevent="submit">
        <h2 class="text-2xl font-black">手机号登录</h2>
        <p class="mb-6 mt-2 text-sm text-zinc-500">验证码、微信和 Apple 登录入口在学习版中模拟。</p>
        <n-form-item label="手机号" path="phone">
          <n-input v-model:value="form.phone" placeholder="请输入手机号" />
        </n-form-item>
        <n-form-item label="验证码" path="code">
          <n-input-group>
            <n-input v-model:value="form.code" placeholder="请输入验证码" />
            <n-button @click="message.success('验证码已发送')">发送</n-button>
          </n-input-group>
        </n-form-item>
        <n-checkbox v-model:checked="form.agree">同意用户协议与隐私政策</n-checkbox>
        <button class="primary-button mt-6 w-full" type="submit">
          <LogIn class="h-4 w-4" />
          登录 / 注册
        </button>
      </n-form>
    </section>
  </main>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useMessage, type FormInst, type FormRules } from 'naive-ui';
import { LogIn } from 'lucide-vue-next';
import BrandMark from '@/components/BrandMark.vue';

const router = useRouter();
const message = useMessage();
const formRef = ref<FormInst | null>(null);
const form = reactive({ phone: '', code: '', agree: false });

const rules: FormRules = {
  phone: [{ required: true, message: '请输入手机号', trigger: 'blur' }],
  code: [{ required: true, message: '请输入验证码', trigger: 'blur' }],
};

async function submit() {
  await formRef.value?.validate();
  if (!form.agree) {
    message.warning('请先同意底部协议');
    return;
  }
  router.push('/');
}
</script>

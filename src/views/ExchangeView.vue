<template>
  <div class="surface relative max-w-xl overflow-hidden p-6">
    <div ref="reference" class="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-bold text-amber-700" @mouseenter="open = true" @mouseleave="open = false">
      专业版权益
    </div>
    <div v-if="open" ref="floating" :style="floatingStyles" class="z-30 rounded-lg border border-line bg-white p-3 text-sm shadow-soft">
      支持更多协作者、PDF 导出和历史版本。
    </div>
    <h1 class="mt-5 text-2xl font-black">让灵感落地快如闪电</h1>
    <p class="muted mt-2">输入兑换码以模拟会员兑换流程。</p>
    <div class="mt-5 flex gap-2">
      <n-input v-model:value="code" placeholder="请输入兑换码" />
      <n-button type="primary" @click="message.success(code ? '兑换成功' : '请输入兑换码')">兑换</n-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useFloating, offset, flip, shift } from '@floating-ui/vue';
import { useMessage } from 'naive-ui';

const message = useMessage();
const code = ref('');
const open = ref(false);
const reference = ref<HTMLElement | null>(null);
const floating = ref<HTMLElement | null>(null);
const { floatingStyles } = useFloating(reference, floating, {
  placement: 'bottom-start',
  middleware: [offset(8), flip(), shift()],
});
</script>

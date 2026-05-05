<template>
  <div class="min-h-screen bg-[#f6f7f9] lg:grid lg:grid-cols-[248px_1fr]">
    <aside class="hidden border-r border-line bg-white p-4 lg:block">
      <BrandMark />
      <nav class="mt-8 grid gap-1">
        <RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50" active-class="bg-amber-50 text-ink">
          <component :is="item.icon" class="h-4 w-4" />
          {{ item.label }}
        </RouterLink>
      </nav>
    </aside>
    <section class="min-w-0">
      <header class="glass sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line px-4 lg:px-6">
        <div class="flex items-center gap-3">
          <n-drawer v-model:show="showNav" width="280">
            <n-drawer-content title="导航">
              <nav class="grid gap-1">
                <RouterLink v-for="item in nav" :key="item.to" :to="item.to" class="flex h-10 items-center gap-3 rounded-lg px-3 text-sm font-medium text-zinc-600 hover:bg-zinc-50" @click="showNav = false">
                  <component :is="item.icon" class="h-4 w-4" />
                  {{ item.label }}
                </RouterLink>
              </nav>
            </n-drawer-content>
          </n-drawer>
          <button class="tool-button lg:hidden" title="打开导航" @click="showNav = true">
            <Menu class="h-4 w-4" />
          </button>
          <strong>{{ title }}</strong>
        </div>
        <div class="flex items-center gap-2">
          <n-button quaternary circle title="消息通知" @click="message.info('有 2 条协作通知')">
            <template #icon><Bell class="h-4 w-4" /></template>
          </n-button>
          <n-button quaternary circle title="帮助" @click="showHelp = true">
            <template #icon><CircleHelp class="h-4 w-4" /></template>
          </n-button>
          <div class="grid h-9 w-9 place-items-center rounded-full bg-zinc-200 text-sm font-bold">我</div>
        </div>
      </header>
      <main class="p-4 lg:p-6">
        <RouterView />
      </main>
    </section>
    <n-drawer v-model:show="showHelp" width="420" placement="right">
      <n-drawer-content title="操作帮助">
        <div class="grid gap-3 text-sm text-zinc-600">
          <p>表格支持直接编辑、拖拽排序、列重命名和显隐设置。</p>
          <p>拍摄计划可以把镜头组织到不同拍摄日，通告页会汇总剧组、地点和天气信息。</p>
          <p>当前版本使用本地 mock 数据，后端 NestJS/Prisma 骨架已预留真实 API 接入点。</p>
        </div>
      </n-drawer-content>
    </n-drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useMessage } from 'naive-ui';
import { Bell, CircleHelp, Contact, Gift, Home, Lightbulb, Menu, MessageSquare } from 'lucide-vue-next';
import BrandMark from '@/components/BrandMark.vue';

const route = useRoute();
const message = useMessage();
const showNav = ref(false);
const showHelp = ref(false);

const nav = [
  { to: '/', label: '项目', icon: Home },
  { to: '/inSpiration', label: '灵感板', icon: Lightbulb },
  { to: '/contactV2', label: '联系人', icon: Contact },
  { to: '/feedback', label: '反馈', icon: MessageSquare },
  { to: '/exchange', label: '兑换', icon: Gift },
];

const title = computed(() => nav.find(item => item.to === route.path)?.label || '项目空间');
</script>

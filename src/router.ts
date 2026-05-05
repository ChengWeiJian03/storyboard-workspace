import { createRouter, createWebHashHistory } from 'vue-router';
import LoginView from './views/LoginView.vue';
import ShellLayout from './views/ShellLayout.vue';
import HomeView from './views/HomeView.vue';
import InspirationView from './views/InspirationView.vue';
import ContactView from './views/ContactView.vue';
import FeedbackView from './views/FeedbackView.vue';
import ExchangeView from './views/ExchangeView.vue';
import ProjectWorkspace from './views/ProjectWorkspace.vue';
import ExportView from './views/ExportView.vue';

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/login', component: LoginView },
    { path: '/signIn', redirect: '/login' },
    {
      path: '/',
      component: ShellLayout,
      children: [
        { path: '', name: 'home', component: HomeView },
        { path: 'inSpiration', name: 'inspiration', component: InspirationView },
        { path: 'contactV2', name: 'contact', component: ContactView },
        { path: 'feedback', name: 'feedback', component: FeedbackView },
        { path: 'exchange', name: 'exchange', component: ExchangeView },
        { path: 'exportNewV2/:type?/:id?', name: 'export', component: ExportView },
      ],
    },
    { path: '/detail/:id', name: 'detail', component: ProjectWorkspace },
    { path: '/storyboard/:id?', redirect: to => `/detail/${to.params.id || 'p1'}` },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
});

export default router;

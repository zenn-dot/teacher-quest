import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ProfileView from '../views/ProfileView.vue'
import TeacherView from '../views/TeacherView.vue'
import QuestsView from '../views/QuestsView.vue'
import MissionView from '../views/MissionView.vue'
import FinalView from '../views/FinalView.vue'

export const screens = ['/', '/profile', '/teacher', '/quests', '/mission', '/final']

export const router = createRouter({
  // Hash history needs no server rewrite rules.
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomeView },
    { path: '/profile', component: ProfileView },
    { path: '/teacher', component: TeacherView },
    { path: '/quests', component: QuestsView },
    { path: '/mission', component: MissionView },
    { path: '/final', component: FinalView },
    { path: '/:rest(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

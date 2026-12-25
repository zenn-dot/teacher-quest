<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { screens } from '../router'
import { useGame } from '../composables/useGame'
import PixelIcon from './PixelIcon.vue'

const route = useRoute()
const { score } = useGame()
const level = computed(() => String(screens.indexOf(route.path) + 1).padStart(2, '0'))
</script>

<template>
  <header class="hud">
    <span class="lives" role="img" aria-label="3 lives">
      <PixelIcon v-for="n in 3" :key="n" name="heart" :size="24" />
    </span>
    <span>LEVEL {{ level }}</span>
    <span class="score">SCORE: {{ String(score).padStart(6, '0') }}</span>
    <nav aria-label="Main">
      <RouterLink to="/" class="home">START</RouterLink>
      <RouterLink to="/profile">ABOUT</RouterLink>
      <RouterLink to="/quests">QUESTS</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.hud {
  position: sticky; top: 0; z-index: 20; display: flex; flex-wrap: wrap; align-items: center; gap: 4px 28px;
  padding: 8px clamp(12px, 3vw, 36px); background: var(--cream); color: var(--ink);
  border-bottom: 4px solid var(--ink); font: 1.55rem var(--pixel);
}
.lives { display: flex; gap: 5px; }
nav { display: flex; gap: 6px; margin-left: auto; }
a { color: var(--ink); text-decoration: none; padding: 2px 10px; }
a:hover { background: var(--yellow); }
a.router-link-exact-active { background: var(--ink); color: var(--yellow); }
@media (max-width: 560px) {
  .hud { font-size: 1.25rem; gap: 2px 14px; justify-content: space-between; }
  nav { margin: 0; width: 100%; justify-content: center; }
}
</style>

<script setup lang="ts">
import PixelIcon from './PixelIcon.vue'

const colors = ['#ffd23f', '#f28c28', '#8b6fd6', '#e8455a', '#4aa8e8', '#fff6dc']
const pieces = Array.from({ length: 70 }, (_, i) => ({
  coin: i % 6 === 0,
  style: {
    left: `${(i * 37) % 100}%`,
    background: i % 6 === 0 ? 'none' : colors[i % colors.length],
    animationDelay: `${(i % 17) * 0.12}s`,
    animationDuration: `${2.4 + (i % 7) * 0.3}s`,
  },
}))
</script>

<template>
  <div class="confetti" aria-hidden="true">
    <span v-for="(p, i) in pieces" :key="i" :style="p.style"><PixelIcon v-if="p.coin" name="coin" :size="24" /></span>
  </div>
</template>

<style scoped>
.confetti { position: fixed; inset: 0; overflow: hidden; pointer-events: none; z-index: 30; }
span { position: absolute; top: -30px; width: 10px; height: 14px; animation: fall 3s linear 2 both; }
@keyframes fall { to { transform: translateY(110vh) rotate(720deg); } }
@media (prefers-reduced-motion: reduce) { .confetti { display: none; } }
</style>

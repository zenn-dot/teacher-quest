<script setup lang="ts">
defineProps<{ speaker: string }>()
</script>

<template>
  <div class="dialogue">
    <p class="speaker">{{ speaker }}</p>
    <div class="lines"><slot /></div>
    <span class="next" aria-hidden="true"></span>
  </div>
</template>

<style scoped>
.dialogue {
  position: relative; margin-top: 18px; padding: 30px 28px 26px; text-align: left;
  background: var(--navy); color: var(--cream); border: 4px solid var(--cream);
  box-shadow: 0 0 0 4px var(--ink), 0 10px 0 4px rgb(0 0 0 / 30%);
}
.speaker {
  position: absolute; top: -20px; left: 18px; margin: 0; padding: 0 14px;
  background: var(--orange); color: var(--ink); border: 4px solid var(--ink); font: 1.4rem var(--pixel);
}
.lines { font-size: 1.15rem; max-width: 62ch; }
.lines :deep(p:last-child) { margin-bottom: 0; }
.next {
  position: absolute; right: 14px; bottom: 10px; border: 8px solid transparent;
  border-top-color: var(--yellow); border-bottom: 0; animation: blink 1s steps(2) infinite;
}
@keyframes blink { 50% { opacity: 0; } }
</style>

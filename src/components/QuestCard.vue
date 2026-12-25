<script setup lang="ts">
import type { Quest } from '../data/quests'
import PixelIcon from './PixelIcon.vue'
import PixelButton from './PixelButton.vue'

defineProps<{ quest: Quest; selected: boolean }>()
defineEmits<{ pick: [] }>()
</script>

<template>
  <article class="card" :class="{ featured: quest.featured, selected }">
    <header>
      <PixelIcon :name="quest.icon" :size="46" />
      <h2><span>Quest {{ quest.number }}</span>{{ quest.title }}</h2>
    </header>
    <div class="body">
      <p v-for="p in quest.paragraphs" :key="p">{{ p }}</p>
      <template v-if="quest.list">
        <p>{{ quest.list.intro }}</p>
        <ul><li v-for="i in quest.list.items" :key="i">{{ i }}</li></ul>
        <p>{{ quest.list.outro }}</p>
      </template>
    </div>
    <p class="reward"><PixelIcon name="coin" :size="22" /><span><strong>Reward:</strong> {{ quest.reward }}</span></p>
    <PixelButton :variant="selected ? 'orange' : 'cream'" :aria-pressed="selected" @click="$emit('pick')">
      {{ selected ? 'Quest marked' : 'Mark this quest' }}
    </PixelButton>
  </article>
</template>

<style scoped>
.card {
  display: flex; flex-direction: column; background: var(--cream); color: var(--ink);
  border: 4px solid var(--ink); box-shadow: 8px 8px 0 rgb(0 0 0 / 35%); padding: 0 20px 24px;
  transition: transform 0.15s steps(3);
}
.card:hover { transform: translateY(-5px); }
header { display: flex; align-items: center; gap: 14px; margin: 0 -20px; padding: 12px 20px; background: #f7d98b; border-bottom: 4px solid var(--ink); }
h2 { margin: 0; font: 400 2rem/1 var(--pixel); }
h2 span { display: block; font-size: 1.25rem; color: #5b3fa6; }
.body { flex: 1; }
.reward { display: flex; gap: 10px; align-items: flex-start; border-top: 4px dashed #c7ae72; padding-top: 14px; }
.reward svg { flex: none; margin-top: 3px; }
.selected { outline: 6px solid var(--orange); outline-offset: 2px; }
.featured { grid-column: 1 / -1; box-shadow: 0 0 0 5px var(--yellow), 10px 12px 0 5px rgb(0 0 0 / 35%); }
.featured header { background: var(--yellow); }
.featured h2 { font-size: 2.5rem; }
@media (min-width: 800px) {
  .featured .body { columns: 2; column-gap: 40px; }
  .featured .body p:first-child { margin-top: 1em; }
}
</style>

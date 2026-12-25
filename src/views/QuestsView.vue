<script setup lang="ts">
import PixelButton from '../components/PixelButton.vue'
import QuestCard from '../components/QuestCard.vue'
import { quests, type AssignmentId } from '../data/quests'
import { useGame } from '../composables/useGame'

const { state } = useGame()
const toggle = (id: AssignmentId) => (state.picked = state.picked === id ? '' : id)
</script>

<template>
  <div class="content">
    <h1 class="title" tabindex="-1">AVAILABLE QUESTS</h1>
    <p class="subtitle">"Choose a challenge that I can complete to earn additional academic points."</p>
    <div class="grid">
      <QuestCard v-for="q in quests" :key="q.id" :quest="q" :selected="state.picked === q.id" @pick="toggle(q.id)" />
    </div>
    <p class="subtitle note">You can choose any of these quests, or suggest a completely different assignment.</p>
    <div class="nav-row">
      <PixelButton to="/teacher" variant="cream">Back</PixelButton>
      <PixelButton to="/mission">Why this matters</PixelButton>
    </div>
  </div>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 30px; width: 100%; text-align: left; }
.note { border: 4px dashed var(--yellow); padding: 12px 20px; }
@media (max-width: 860px) { .grid { grid-template-columns: minmax(0, 1fr); } }
</style>

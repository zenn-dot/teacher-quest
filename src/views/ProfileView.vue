<script setup lang="ts">
import PixelButton from '../components/PixelButton.vue'
import PixelCharacter from '../components/PixelCharacter.vue'

const stats = [
  ['Class', 'Backend Development Student'],
  ['Main skill', 'Python / Backend Development'],
  ['Current mission', 'Improve Academic Performance'],
  ['Motivation', 'HIGH'],
]
</script>

<template>
  <div class="content">
    <h1 class="title" tabindex="-1">PLAYER PROFILE</h1>
    <div class="stage">
      <div class="left">
        <PixelCharacter pose="player" name="Player 1" />
        <dl>
          <template v-for="[k, v] in stats" :key="k"><dt>{{ k }}</dt><dd>{{ v }}</dd></template>
        </dl>
        <div class="bar" aria-hidden="true"><span v-for="n in 10" :key="n"></span></div>
      </div>
      <div class="paper story">
        <p>Hello, Zhan Agai!</p>
        <p>I'm a Backend Development student, and I want to improve my academic performance through additional work.</p>
        <p>My long-term goal is to continue studying IT abroad, so my academic results are important for my future.</p>
        <p>I'm not asking for points without effort. I want to earn this opportunity by completing something meaningful.</p>
      </div>
    </div>
    <div class="nav-row">
      <PixelButton to="/" variant="cream">Back</PixelButton>
      <PixelButton to="/teacher">Meet the quest giver</PixelButton>
    </div>
  </div>
</template>

<style scoped>
.stage { align-items: center; --sprite-h: 320px; }
.left { width: 100%; max-width: 340px; }
.story { font-size: 1.2rem; }
dl { margin: 18px 0 0; text-align: left; background: #0f0c2e; border: 4px solid var(--purple); padding: 12px 16px; }
dt { font: 1.25rem var(--pixel); color: var(--yellow); }
dd { margin: 0 0 8px; }
.bar { display: flex; gap: 4px; background: #0f0c2e; border: 4px solid var(--purple); border-top: 0; padding: 0 16px 14px; }
.bar span { flex: 1; height: 14px; background: var(--orange); }
</style>

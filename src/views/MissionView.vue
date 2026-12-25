<script setup lang="ts">
import PixelButton from '../components/PixelButton.vue'
import PixelCharacter from '../components/PixelCharacter.vue'
import PixelIcon from '../components/PixelIcon.vue'

const steps = ['Ask for a quest', 'Get the task', 'Do the work', "Teacher's review"]
</script>

<template>
  <div class="content">
    <h1 class="title" tabindex="-1">WHY THIS MATTERS</h1>
    <div class="stage flip">
      <div class="paper story">
        <p>My goal is to improve my average grade to 75–80.</p>
        <p>I understand that this requires real effort, and I'm ready to take responsibility for completing additional work.</p>
        <p>I would appreciate an opportunity to prove my knowledge through a practical challenge.</p>
      </div>
      <div class="character gear">
        <div class="items" aria-hidden="true">
          <PixelIcon name="scroll" :size="40" /><PixelIcon name="pad" :size="54" /><PixelIcon name="star" :size="36" />
        </div>
        <PixelCharacter pose="player" name="Preparing for adventure" />
      </div>
    </div>
    <section class="progress" aria-labelledby="progress-title">
      <h2 id="progress-title">Mission progress</h2>
      <ol>
        <li v-for="(s, i) in steps" :key="s" :class="{ now: i === 0 }" :aria-current="i === 0 ? 'step' : undefined">
          <span class="seg"></span>{{ s }}
        </li>
      </ol>
      <p><PixelIcon name="trophy" :size="30" /> Target: an average of 75–80. It is a goal to work for, not a guaranteed result.</p>
    </section>
    <div class="nav-row">
      <PixelButton to="/quests" variant="cream">Back</PixelButton>
      <PixelButton to="/final">Go to the final quest</PixelButton>
    </div>
  </div>
</template>

<style scoped>
.stage { align-items: center; }
.story { font-size: 1.25rem; }
.gear { display: flex; flex-direction: column; align-items: center; gap: 10px; --sprite-h: 320px; }
.items { display: flex; gap: 24px; align-items: center; }
.progress { width: 100%; background: #0f0c2e; border: 4px solid var(--purple); padding: 4px 22px 8px; text-align: left; }
h2 { font: 400 2rem var(--pixel); color: var(--yellow); margin: 10px 0; }
ol { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; font-size: 0.95rem; line-height: 1.3; }
.seg { display: block; height: 30px; margin-bottom: 8px; border: 4px solid var(--cream); }
.now .seg { background: repeating-linear-gradient(90deg, var(--orange) 0 14px, var(--yellow) 14px 28px); }
.progress p { display: flex; gap: 12px; align-items: center; }
.progress p svg { flex: none; }
</style>

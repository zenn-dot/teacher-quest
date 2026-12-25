<script setup lang="ts">
import PixelButton from '../components/PixelButton.vue'
import PixelCharacter from '../components/PixelCharacter.vue'
import DialogueBox from '../components/DialogueBox.vue'
import PixelIcon from '../components/PixelIcon.vue'
</script>

<template>
  <div class="content">
    <h1 class="title" tabindex="-1">QUEST GIVER</h1>
    <p class="subtitle">"Every great adventure needs someone to give you a challenge."</p>
    <div class="npc">
      <span class="mark" aria-hidden="true">!</span>
      <PixelCharacter pose="idle" />
      <p class="plate"><PixelIcon name="scroll" :size="22" /> Zhan Agai (NPC)</p>
    </div>
    <DialogueBox speaker="Student" class="talk">
      <p>"Zhan Agai, I would like to ask you for one more opportunity to demonstrate what I can do."</p>
    </DialogueBox>
    <div class="nav-row">
      <PixelButton to="/profile" variant="cream">Back</PixelButton>
      <PixelButton to="/quests">See available quests</PixelButton>
    </div>
  </div>
</template>

<style scoped>
.npc { display: flex; flex-direction: column; align-items: center; --sprite-h: 360px; }
.mark { font: 4rem/1 var(--pixel); color: var(--yellow); text-shadow: 0 5px var(--ink); animation: bob 0.9s steps(3) infinite alternate; }
@keyframes bob { to { transform: translateY(-8px); } }
.plate { display: flex; gap: 10px; align-items: center; margin: 12px 0 0; padding: 0 14px; background: var(--cream); color: var(--ink); border: 3px solid var(--ink); font: 1.4rem var(--pixel); }
.talk { width: min(720px, 100%); }
</style>

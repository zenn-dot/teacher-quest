<script setup lang="ts">
import { nextTick, ref } from 'vue'
import PixelButton from '../components/PixelButton.vue'
import PixelCharacter from '../components/PixelCharacter.vue'
import DialogueBox from '../components/DialogueBox.vue'
import ResponseForm from '../components/ResponseForm.vue'
import Confetti from '../components/Confetti.vue'

type Choice = 'ask' | 'accept' | 'discuss' | 'later'
const choice = ref<Choice>('ask')
const heading = ref<HTMLElement>()

async function choose(next: Choice) {
  choice.value = next
  await nextTick()
  window.scrollTo(0, 0)
  heading.value?.focus({ preventScroll: true })
}
</script>

<template>
  <div class="content">
    <template v-if="choice === 'ask'">
      <h1 ref="heading" class="title" tabindex="-1">THE FINAL QUEST</h1>
      <div class="duel">
        <PixelCharacter pose="goodjob" name="Zhan Agai" />
        <PixelCharacter pose="player" name="Student" />
      </div>
      <DialogueBox speaker="Student" class="talk">
        <p>"Zhan Agai, would you consider giving me an additional assignment or an individual project opportunity?"</p>
      </DialogueBox>
      <div class="choices" role="group" aria-label="Teacher's choice">
        <PixelButton @click="choose('accept')">ACCEPT THE QUEST</PixelButton>
        <PixelButton variant="purple" @click="choose('discuss')">LET'S DISCUSS THE TASK</PixelButton>
        <PixelButton variant="cream" @click="choose('later')">MAYBE NEXT TIME</PixelButton>
      </div>
      <PixelButton to="/mission" variant="cream">Back</PixelButton>
    </template>

    <template v-else>
      <Confetti v-if="choice === 'accept'" />
      <h1 ref="heading" class="title" tabindex="-1">
        {{ choice === 'accept' ? 'QUEST ACCEPTED!' : choice === 'discuss' ? 'NEW QUEST UNLOCKED!' : 'QUEST DECLINED' }}
      </h1>
      <p v-if="choice === 'accept'" class="subtitle">"Thank you for giving me this opportunity! I'm ready to complete the challenge."</p>
      <p v-else-if="choice === 'later'" class="subtitle">"Thank you for considering my proposal. I understand and appreciate your time."</p>
      <p v-else class="subtitle">Choose the assignment you would like to offer.</p>

      <p class="notice">One more step: press <strong>Send response</strong> so your student receives your answer.</p>

      <div class="stage">
        <div class="character who">
          <PixelCharacter :pose="choice === 'later' ? 'defeat' : choice === 'accept' ? 'goodjob' : 'hello'" />
          <PixelCharacter v-if="choice === 'accept'" pose="player" />
        </div>
        <ResponseForm
          :key="choice"
          class="form"
          :decision="choice === 'accept' ? 'Accept the quest' : choice === 'discuss' ? 'Let\'s discuss the task' : 'Maybe next time'"
          :choose-assignment="choice !== 'later'"
          :require-assignment="choice === 'discuss'"
        />
      </div>
      <div class="nav-row">
        <PixelButton variant="cream" @click="choose('ask')">Change my choice</PixelButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.duel { display: flex; width: min(820px, 100%); justify-content: space-between; align-items: flex-end; --sprite-h: clamp(230px, 40vh, 360px); }
.talk { width: min(820px, 100%); }
.choices { display: flex; flex-wrap: wrap; justify-content: center; gap: 22px; }
.notice { margin: 0; color: var(--yellow); }
.stage { align-items: start; }
.who { display: flex; flex-direction: row; justify-content: center; align-items: flex-end; gap: 10px; --sprite-h: 340px; }
.form { width: 100%; }
@media (max-width: 720px) { .who { --sprite-h: 250px; } }
</style>

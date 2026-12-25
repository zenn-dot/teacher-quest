<script setup lang="ts">
import { computed, ref } from 'vue'
import { Send, Copy, Mail } from '@lucide/vue'
import { assignments, type AssignmentId } from '../data/quests'
import { asText, contactEmail, isConfigured, sendResponse, type TeacherResponse } from '../composables/sendResponse'
import { useGame } from '../composables/useGame'
import PixelButton from './PixelButton.vue'

const props = defineProps<{ decision: string; chooseAssignment?: boolean; requireAssignment?: boolean }>()

const { state } = useGame()
const assignment = ref<AssignmentId | ''>(state.picked)
const message = ref('')
const honeypot = ref('')
const status = ref<'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'>('idle')
const error = ref('')
const copied = ref('')

const response = computed<TeacherResponse>(() => ({
  decision: props.decision,
  assignment: props.chooseAssignment ? (assignments.find((a) => a.id === assignment.value)?.label ?? '') : '',
  message: message.value.trim(),
}))
const mailto = computed(
  () => `mailto:${contactEmail}?subject=${encodeURIComponent('Teacher Quest response')}&body=${encodeURIComponent(asText(response.value))}`,
)

async function submit() {
  error.value = ''
  copied.value = ''
  if (props.requireAssignment && !assignment.value) return void (error.value = 'Choose an assignment first.')
  if (assignment.value === 'other' && !message.value.trim()) return void (error.value = 'Describe the other assignment in the text field.')
  if (honeypot.value) return
  if (!isConfigured) return void (status.value = 'unconfigured')
  status.value = 'sending'
  try {
    await sendResponse(response.value)
    status.value = 'sent'
    state.sent = true
  } catch {
    status.value = 'failed'
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(asText(response.value))
    copied.value = 'Copied. Paste it into a message to your student.'
  } catch {
    copied.value = 'Copying is blocked here. Select the text above and copy it.'
  }
}
</script>

<template>
  <div v-if="status === 'sent'" class="panel done" role="status">
    <h3>Response sent</h3>
    <p>Your answer is on its way to your student. Thank you!</p>
  </div>

  <form v-else class="panel" novalidate @submit.prevent="submit">
    <fieldset v-if="chooseAssignment">
      <legend>Which assignment would you like to offer?<span v-if="!requireAssignment"> (optional)</span></legend>
      <label v-for="a in assignments" :key="a.id" class="option">
        <input v-model="assignment" type="radio" name="assignment" :value="a.id" />
        {{ a.label }}
      </label>
    </fieldset>

    <label class="field">
      {{ chooseAssignment ? 'Task or requirements (optional)' : 'Message (optional)' }}
      <textarea v-model="message" rows="4" maxlength="3000" />
    </label>
    <input v-model="honeypot" class="trap" type="text" tabindex="-1" autocomplete="off" aria-hidden="true" />

    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <div v-if="status === 'failed' || status === 'unconfigured'" class="fallback" role="alert">
      <p>
        <strong>Your answer was not sent.</strong>
        {{ status === 'unconfigured'
          ? 'This website does not have a sending service set up yet.'
          : 'The sending service did not confirm it. Check your connection and try again, or send it yourself.' }}
      </p>
      <pre>{{ asText(response) }}</pre>
      <div class="row">
        <PixelButton variant="cream" @click="copy"><Copy :size="20" aria-hidden="true" />Copy answer</PixelButton>
        <a v-if="contactEmail" :href="mailto" class="mail"><Mail :size="20" aria-hidden="true" />Email it instead</a>
      </div>
      <p v-if="copied" role="status">{{ copied }}</p>
    </div>

    <PixelButton type="submit" :disabled="status === 'sending'">
      <Send :size="20" aria-hidden="true" />{{ status === 'sending' ? 'Sending…' : 'Send response' }}
    </PixelButton>
  </form>
</template>

<style scoped>
.panel { display: grid; gap: 18px; text-align: left; background: var(--cream); color: var(--ink); border: 4px solid var(--ink); padding: 22px; box-shadow: 8px 8px 0 rgb(0 0 0 / 35%); }
fieldset { border: 0; margin: 0; padding: 0; display: grid; gap: 8px; }
legend { font-weight: 700; margin-bottom: 10px; }
.option { display: flex; align-items: center; gap: 12px; padding: 10px 12px; border: 3px solid var(--ink); background: #fffaf0; cursor: pointer; }
.option:has(:checked) { background: var(--yellow); }
input[type='radio'] { width: 20px; height: 20px; accent-color: var(--ink); flex: none; }
.field { display: grid; gap: 8px; font-weight: 700; }
textarea { width: 100%; font: 1rem var(--body); padding: 10px; border: 3px solid var(--ink); border-radius: 0; background: #fffaf0; color: var(--ink); resize: vertical; }
.trap { position: absolute; left: -9999px; }
.error { color: #a3152b; font-weight: 700; margin: 0; }
.fallback { border: 3px dashed #a3152b; padding: 0 14px 18px; }
pre { white-space: pre-wrap; overflow-wrap: anywhere; background: #fffaf0; padding: 10px; user-select: all; }
.row { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; }
.mail { display: inline-flex; gap: 8px; align-items: center; color: var(--ink); font-weight: 700; }
h3 { font: 400 2.2rem var(--pixel); margin: 0; }
.done p { margin: 0; }
</style>

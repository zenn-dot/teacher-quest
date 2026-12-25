<script setup lang="ts">
import { RouterLink } from 'vue-router'

defineProps<{ to?: string; variant?: 'yellow' | 'orange' | 'purple' | 'cream'; type?: 'button' | 'submit' }>()
</script>

<template>
  <component :is="to ? RouterLink : 'button'" :to="to" :type="to ? undefined : (type ?? 'button')" class="btn" :class="variant ?? 'yellow'">
    <slot />
  </component>
</template>

<style scoped>
.btn {
  display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; padding: 6px 24px;
  font: 1.6rem/1.1 var(--pixel); text-align: center; text-decoration: none; cursor: pointer;
  color: var(--ink); border: 4px solid var(--ink); border-radius: 0;
  box-shadow: inset -4px -4px 0 rgb(0 0 0 / 22%), inset 4px 4px 0 rgb(255 255 255 / 45%), 0 6px 0 var(--ink);
  transition: transform 0.1s steps(2), filter 0.1s;
}
.btn:hover:not(:disabled) { transform: translateY(-2px); filter: brightness(1.08); }
.btn:active:not(:disabled) { transform: translateY(5px); }
.btn:disabled { opacity: 0.6; cursor: wait; }
.yellow { background: var(--yellow); }
.orange { background: var(--orange); }
.purple { background: var(--purple); color: #fff; }
.cream { background: var(--cream); }
</style>

<script setup lang="ts">
import { nextTick, watch } from 'vue'
import { useRoute } from 'vue-router'
import GameHUD from './components/GameHUD.vue'
import { useGame } from './composables/useGame'

const route = useRoute()
const { state } = useGame()

watch(() => route.path, (path) => state.visited.add(path), { immediate: true })

// Move keyboard and screen-reader focus to the new level's title.
async function focusTitle() {
  await nextTick()
  document.querySelector<HTMLElement>('.title')?.focus({ preventScroll: true })
  window.scrollTo(0, 0)
}
</script>

<template>
  <GameHUD />
  <RouterView v-slot="{ Component }">
    <Transition name="fade" mode="out-in" @after-enter="focusTitle">
      <main :key="route.path" class="screen">
        <component :is="Component" />
        <div class="ground" aria-hidden="true"></div>
      </main>
    </Transition>
  </RouterView>
</template>

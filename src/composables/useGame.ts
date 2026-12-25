import { computed, reactive } from 'vue'
import type { AssignmentId } from '../data/quests'

const state = reactive({
  visited: new Set<string>(['/']),
  picked: '' as AssignmentId | '',
  sent: false,
})

/** Decorative progress: points for each screen explored, plus a send bonus. */
const score = computed(() => (state.visited.size - 1) * 1000 + (state.sent ? 5000 : 0))

export function useGame() {
  return { state, score }
}

<script setup lang="ts">
import { computed } from 'vue'

// Each letter is one pixel; "." is transparent.
const art = {
  heart: ['.kk...kk.', 'krrk.krrk', 'krwrkrrrk', 'krrrrrrrk', '.krrrrrk.', '..krrrk..', '...krk...', '....k....'],
  coin: ['..kkkk..', '.kyyyyk.', 'kyywwyok', 'kywyyyok', 'kywyyyok', 'kyyyyyok', '.kyooyk.', '..kkkk..'],
  star: ['....k....', '...kyk...', '...kyk...', 'kkkyyykkk', 'kyyyyyyyk', '.kyyyyyk.', '..kyyyk..', '.kyykyyk.', '.kk...kk.'],
  trophy: ['kkkkkkkkkkk', 'kykywyyykyk', 'kykywyyykyk', '.kkyyyyykk.', '...kyyyk...', '....kyk....', '....kyk....', '..kkoookk..', '..kkkkkkk..'],
  chest: ['.kkkkkkkk.', 'koooooooook', 'koyooooyok', 'kkkkyykkkk', 'koyokkoyok', 'koyooooyok', 'kkkkkkkkkk'],
  scroll: ['.kkkkkkk.', 'kwwwwwwwk', '.kwkkkwk.', '.kwwwwwk.', '.kwkkkwk.', '.kwwwwwk.', 'kwwwwwwwk', '.kkkkkkk.'],
  pad: ['..kkkkkkkkk..', '.kpppppppppk.', 'kppwppppprppk', 'kpwwwpppypgpk', 'kppwpppppbppk', 'kpppkkkkkpppk', '.kkk.....kkk.'],
} as const

const colors: Record<string, string> = {
  k: '#14102b', r: '#e8455a', w: '#fff6dc', y: '#ffd23f', o: '#f28c28', p: '#8b6fd6', g: '#5cb85c', b: '#4aa8e8',
}

const props = withDefaults(defineProps<{ name: keyof typeof art; size?: number }>(), { size: 24 })
const rows = computed(() => art[props.name])
const width = computed(() => Math.max(...rows.value.map((r) => r.length)))
const pixels = computed(() =>
  rows.value.flatMap((row, y) => [...row].flatMap((c, x) => (c === '.' ? [] : [{ x, y, fill: colors[c] }]))),
)
</script>

<template>
  <svg :width="size" :height="(size * rows.length) / width" :viewBox="`0 0 ${width} ${rows.length}`" shape-rendering="crispEdges" aria-hidden="true">
    <rect v-for="p in pixels" :key="`${p.x}-${p.y}`" :x="p.x" :y="p.y" width="1.02" height="1.02" :fill="p.fill" />
  </svg>
</template>

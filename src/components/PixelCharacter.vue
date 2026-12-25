<script setup lang="ts">
import player from '../assets/characters/player.webp'
import hello from '../assets/characters/teacher-hello.webp'
import idle from '../assets/characters/teacher-idle.webp'
import defeat from '../assets/characters/teacher-defeat.webp'
import goodjob from '../assets/characters/teacher-goodjob.webp'

const sprites = {
  player: { src: player, w: 267, h: 600, alt: 'Pixel-art student in a black hoodie and glasses' },
  hello: { src: hello, w: 444, h: 900, alt: 'Zhan Agai waving hello' },
  idle: { src: idle, w: 295, h: 900, alt: 'Zhan Agai standing' },
  defeat: { src: defeat, w: 409, h: 900, alt: 'Zhan Agai looking a little sad, with a thumbs up' },
  goodjob: { src: goodjob, w: 432, h: 900, alt: 'Zhan Agai smiling with a thumbs up' },
}

defineProps<{ pose: keyof typeof sprites; name?: string }>()
</script>

<template>
  <figure class="character" :class="pose === 'player' ? 'is-player' : 'is-teacher'">
    <img :src="sprites[pose].src" :width="sprites[pose].w" :height="sprites[pose].h" :alt="sprites[pose].alt" />
    <figcaption v-if="name">{{ name }}</figcaption>
  </figure>
</template>

<style scoped>
.character { margin: 0; display: flex; flex-direction: column; align-items: center; }
img {
  height: var(--sprite-h, 340px); width: auto; max-width: 100%; object-fit: contain;
  filter: drop-shadow(0 8px 0 rgb(0 0 0 / 25%));
}
.is-player img { height: calc(var(--sprite-h, 340px) * 0.76); image-rendering: pixelated; }
figcaption {
  margin-top: 10px; padding: 0 12px; background: var(--cream); color: var(--ink);
  border: 3px solid var(--ink); font: 1.35rem var(--pixel);
}
</style>

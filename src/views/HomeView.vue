<script setup lang="ts">
import PixelButton from '../components/PixelButton.vue'
import PixelCharacter from '../components/PixelCharacter.vue'
import PixelIcon from '../components/PixelIcon.vue'

const levels = [
  { name: 'Ask', text: 'Offer to do extra work', icon: 'scroll' as const },
  { name: 'Build', text: 'Complete the chosen task', icon: 'pad' as const },
  { name: 'Review', text: 'The teacher evaluates it', icon: 'trophy' as const },
]
</script>

<template>
  <div class="content hero">
    <aside class="side left">
      <div class="cartridge" aria-hidden="true">
        <div><PixelIcon name="heart" :size="16" /><PixelIcon name="heart" :size="16" /><PixelIcon name="heart" :size="16" /><b>TQ</b></div>
      </div>
      <ol class="path">
        <li v-for="(l, i) in levels" :key="l.name">
          <span class="lvl">LEVEL 0{{ i + 1 }}</span>
          <div><strong>{{ l.name }}</strong>{{ l.text }}</div>
          <PixelIcon :name="l.icon" :size="46" />
        </li>
      </ol>
    </aside>

    <section class="center">
      <div class="meters" aria-hidden="true">
        <PixelIcon name="heart" :size="26" /><PixelIcon name="heart" :size="26" /><PixelIcon name="heart" :size="26" />
        <span class="hp"></span>
        <PixelIcon name="star" :size="26" /><PixelIcon name="star" :size="26" /><PixelIcon name="star" :size="26" />
      </div>
      <h1 class="title" tabindex="-1">TEACHER<br />QUEST</h1>
      <p class="tag">The Grade Adventure</p>
      <div class="band">
        <p>"A student. A teacher. One more opportunity."</p>
        <PixelButton to="/profile" class="press">PRESS START</PixelButton>
      </div>
      <div class="world">
        <PixelCharacter pose="player" name="Student" />
        <PixelCharacter pose="hello" name="Zhan Agai" />
      </div>
    </section>

    <aside class="side right">
      <div class="sky">
        <span class="cloud c1" aria-hidden="true"></span><span class="cloud c2" aria-hidden="true"></span>
        <PixelIcon v-for="n in 5" :key="n" name="coin" :size="24" :class="`coin k${n}`" />
        <h2>QUEST<br />TIME!</h2>
        <PixelButton to="/quests" variant="orange">View quests</PixelButton>
      </div>
      <div class="note">
        <PixelIcon name="chest" :size="54" />
        <p>Every challenge brings you closer to your goal.</p>
      </div>
      <p class="coin-slot">INSERT COIN <PixelIcon name="coin" :size="30" /></p>
    </aside>
  </div>
</template>

<style scoped>
.hero {
  --sprite-h: clamp(250px, 38vh, 390px); width: calc(100% + 32px) !important; margin: -36px -16px 0; padding-bottom: 0 !important;
  display: grid !important; grid-template-columns: minmax(0, 1fr) minmax(0, 1.5fr) minmax(0, 1fr); gap: 0 !important; align-items: stretch !important;
}
.side { display: flex; flex-direction: column; justify-content: center; gap: 24px; padding: 24px clamp(14px, 2vw, 34px); background: var(--cream); color: var(--ink); }
.left { clip-path: polygon(0 0, 100% 0, 97% 12%, 100% 23%, 96% 37%, 99% 52%, 96% 68%, 100% 81%, 97% 92%, 100% 100%, 0 100%); }
.right { clip-path: polygon(0 0, 100% 0, 100% 100%, 0 100%, 3% 88%, 0 74%, 4% 59%, 1% 44%, 4% 31%, 0 18%, 3% 8%); }
.cartridge { align-self: center; width: 150px; padding: 14px 12px 22px; background: #77738a; border: 4px solid var(--ink); border-radius: 10px 10px 0 0; transform: rotate(-6deg); box-shadow: 6px 6px 0 #0003; }
.cartridge div { display: flex; flex-wrap: wrap; justify-content: center; gap: 4px; background: var(--purple); border: 3px solid var(--ink); padding: 8px; }
.cartridge b { width: 100%; text-align: center; font: 3rem/1 var(--pixel); color: var(--yellow); }
.path { list-style: none; margin: 0; padding: 14px; background: #3f9be0; border: 4px solid var(--ink); box-shadow: 6px 6px 0 #0003; display: grid; gap: 22px; }
.path li { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 16px 12px 10px; text-align: left; border: 3px solid var(--ink); background: var(--yellow); font-size: 0.92rem; line-height: 1.3; }
.path li:nth-child(2) { background: var(--orange); transform: translateX(8px); }
.path li:nth-child(3) { background: #e8596a; }
.path li svg { flex: none; }
.path strong { display: block; font: 1.7rem var(--pixel); }
.lvl { position: absolute; top: -13px; left: 10px; padding: 0 8px; background: var(--cream); border: 3px solid var(--ink); font: 1.05rem var(--pixel); }
.center { display: flex; flex-direction: column; align-items: center; min-width: 0; padding-top: 20px; }
.meters { display: flex; align-items: center; gap: 5px; margin-bottom: 14px; }
.hp { width: 90px; height: 14px; margin: 0 10px; border: 3px solid var(--cream); background: linear-gradient(90deg, #5cb85c 75%, #555 0); }
.title {
  font-size: clamp(4.2rem, 10vw, 8.5rem); line-height: 0.8; color: var(--yellow);
  text-shadow: -4px 0 #2f8fe0, 4px 0 #2f8fe0, 0 -4px #2f8fe0, 0 4px #2f8fe0, -4px -4px #2f8fe0, 4px -4px #2f8fe0, -4px 4px #2f8fe0, 4px 4px #2f8fe0, 0 11px var(--ink);
}
.tag { margin: 18px 0; padding: 0 18px; background: var(--orange); color: var(--ink); border: 4px solid var(--ink); font: 1.6rem var(--pixel); }
.band {
  align-self: stretch; padding: 16px 14px 24px; color: var(--ink);
  background: repeating-linear-gradient(90deg, #0000 0 30px, #d9bf7a66 30px 32px), repeating-linear-gradient(#0000 0 30px, #d9bf7a66 30px 32px), var(--cream);
  clip-path: polygon(0 6px, 12% 0, 27% 8px, 45% 1px, 63% 7px, 82% 0, 100% 6px, 100% calc(100% - 6px), 85% 100%, 68% calc(100% - 8px), 49% 100%, 30% calc(100% - 7px), 14% 100%, 0 calc(100% - 6px));
}
.band p { margin: 0 0 14px; font-weight: 700; }
.press { font-size: 2.3rem !important; min-height: 68px !important; animation: pulse 1.2s steps(2) infinite; }
@keyframes pulse { 50% { box-shadow: inset -4px -4px 0 #0003, 0 6px 0 var(--ink), 0 0 0 8px var(--orange); } }
.world {
  flex: 1; align-self: stretch; display: flex; justify-content: space-around; align-items: flex-end; padding: 16px 8px 6px;
  background: url('../assets/backgrounds/hills.svg') bottom / 100% 170px no-repeat;
}
.sky { position: relative; overflow: hidden; padding: 50px 16px 80px; background: linear-gradient(#62b7f0, #a9defa); border: 8px solid #fff; outline: 4px solid var(--ink); transform: rotate(2deg); box-shadow: 8px 8px 0 #0003; }
.sky::after { content: ''; position: absolute; inset: auto 0 0; height: 40px; background: url('../assets/backgrounds/ground.svg') repeat-x top / 40px; }
.sky h2 { position: relative; margin: 0 0 18px; font: 400 clamp(3rem, 4.6vw, 4.4rem)/0.85 var(--pixel); color: var(--yellow); text-shadow: -3px 0 var(--ink), 3px 0 var(--ink), 0 -3px var(--ink), 0 3px var(--ink), 0 7px var(--orange); }
.cloud { position: absolute; width: 60px; height: 18px; background: #fff; box-shadow: 14px -12px 0 -1px #fff; }
.c1 { top: 24px; left: 8px; } .c2 { top: 90px; right: -12px; }
.coin { position: absolute; } .k1 { top: 14px; left: 46%; } .k2 { top: 120px; left: 8%; } .k3 { top: 170px; right: 8%; } .k4 { bottom: 48px; left: 20%; } .k5 { top: 30px; right: 10%; }
.note { display: flex; align-items: center; gap: 14px; text-align: left; font-weight: 700; padding: 6px 16px; background: #fff; border: 4px dashed var(--ink); transform: rotate(-1.5deg); }
.note svg { flex: none; }
.coin-slot { display: flex; justify-content: center; align-items: center; gap: 10px; margin: 0; font: 1.8rem var(--pixel); }
@media (max-width: 1000px) {
  .hero { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); }
  .center { grid-column: 1 / -1; grid-row: 1; min-height: 78vh; }
  .side { clip-path: none; border-top: 4px solid var(--ink); justify-content: flex-start; }
}
@media (max-width: 640px) {
  .hero { grid-template-columns: minmax(0, 1fr); --sprite-h: 260px; }
}
</style>

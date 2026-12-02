<script setup lang="ts">
import { DURATION, playing } from '@/themeSwitch';
</script>

<template>
    <div v-if="playing" :class="['theme-wipe', `to-${playing}`]" :style="{ '--duration': `${DURATION}ms` }" aria-hidden="true">
      <i v-for="n in 6" :key="n" class="wipe-band" :style="{ '--n': n - 1 }" />
      <span class="wipe-shard" />
      <p class="wipe-title">
        <span>{{ playing === 'persona' ? 'Mode Persona' : 'Mode' }}</span>
        <span>{{ playing === 'persona' ? 'Activé !' : 'Classique' }}</span>
      </p>
    </div>
</template>

<style scoped>
/* Transition : des lames obliques balaient l'écran, puis repartent. */
.theme-wipe { --a: #1269ff; --b: #050b2e; --c: #3fe0ff; position: fixed; inset: 0; z-index: 100; overflow: hidden; }
.to-classic { --a: #be3036; --b: #24231f; --c: #f4f1e9; }
.wipe-band { position: absolute; top: -10%; bottom: -10%; left: calc(var(--n) * (100% + 40vh) / 6 - 20vh); width: calc((100% + 40vh) / 6 + 2px); background: var(--a); transform: translateY(-115%) skewX(-18deg); animation: band var(--duration) calc(var(--n) * 35ms - 90ms) cubic-bezier(.75, 0, .25, 1) both; }
.wipe-band:nth-child(even) { background: var(--b); --from: 115%; transform: translateY(115%) skewX(-18deg); }
.wipe-band:nth-child(3) { border-inline: 8px solid var(--c); }
.wipe-shard { position: absolute; top: 50%; left: 50%; width: 120vmax; height: 24vmin; background: #ff2b55; translate: -50% -50%; rotate: -9deg; clip-path: polygon(0 45%, 100% 0, 92% 100%, 6% 80%); animation: shard var(--duration) both; }
.to-classic .wipe-shard { background: #b9a468; }
.wipe-title { position: absolute; top: 50%; left: 50%; display: flex; flex-direction: column; align-items: center; margin: 0; translate: -50% -50%; rotate: -9deg; font: italic 900 clamp(50px, 12vw, 170px)/.9 'Barlow Condensed', Impact, sans-serif; text-transform: uppercase; white-space: nowrap; color: white; animation: title var(--duration) both; }
.wipe-title > span:first-child { text-shadow: 7px 7px 0 var(--b); }
.wipe-title > span:last-child { padding-inline: .2em; background: white; color: var(--a); box-shadow: 10px 9px 0 var(--b); }

@keyframes band {
  0% { transform: translateY(var(--from, -115%)) skewX(-18deg); }
  32%, 66% { transform: translateY(0) skewX(-18deg); }
  94%, 100% { transform: translateY(calc(var(--from, -115%) * -1)) skewX(-18deg); }
}
@keyframes shard {
  0%, 22% { opacity: 0; transform: translateX(-110%) scaleY(.2); }
  36% { opacity: 1; transform: none; }
  64% { opacity: 1; transform: translateX(2%); }
  80%, 100% { opacity: 0; transform: translateX(110%) scaleY(.2); }
}
@keyframes title {
  0%, 27% { opacity: 0; transform: translateX(60vw) scale(1.6); }
  40% { opacity: 1; transform: none; }
  63% { opacity: 1; transform: translateX(-3vw); }
  78%, 100% { opacity: 0; transform: translateX(-70vw); }
}
@media print { .theme-wipe { display: none; } }
</style>

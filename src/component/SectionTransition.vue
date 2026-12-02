<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref } from 'vue';
import { theme, view, toView, type View } from '@/theme';

// Durée totale ; la page se déplace au milieu, quand l'écran est couvert.
const DURATION = 1150;

const sections = {
  '#accueil': { variant: 'about', title: 'Menu', word: 'MENU' },
  '#a-propos': { variant: 'about', title: 'À propos', word: 'STATUS' },
  '#competences': { variant: 'skills', title: 'Compétences', word: 'SKILL' },
  '#projets': { variant: 'projects', title: 'Projets', word: 'QUEST' },
} as const;

const playing = ref<typeof sections[View]>();
// Point de départ de l'onde : l'endroit du clic.
const origin = ref({ x: '50%', y: '50%' });
const timers: number[] = [];

async function show(next: View) {
  view.value = next;
  await nextTick();
  document.getElementById(next.slice(1))?.focus({ preventScroll: true });
}

function goTo(next: View) {
  if (window.location.hash !== next) history.pushState(null, '', next);
  void show(next);
}

// Boutons précédent / suivant du navigateur.
function syncWithUrl() {
  void show(toView(window.location.hash));
}

function handleClick(event: MouseEvent) {
  if (theme.value !== 'persona' || event.defaultPrevented || event.button !== 0 ||
    event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
    !(event.target instanceof Element)) return;
  const hash = event.target.closest('a')?.getAttribute('href');
  if (!hash || !(hash in sections)) return;

  event.preventDefault();
  const next = hash as View;
  if (playing.value || next === view.value) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    goTo(next);
    return;
  }
  // Au clavier, le clic n'a pas de position : l'onde part alors du centre.
  origin.value = event.detail ? { x: `${event.clientX}px`, y: `${event.clientY}px` } : { x: '50%', y: '50%' };
  playing.value = sections[next];
  timers.push(
    window.setTimeout(() => goTo(next), DURATION / 2),
    window.setTimeout(() => { playing.value = undefined; }, DURATION),
  );
}

onMounted(() => {
  document.addEventListener('click', handleClick);
  window.addEventListener('popstate', syncWithUrl);
});
onUnmounted(() => {
  document.removeEventListener('click', handleClick);
  window.removeEventListener('popstate', syncWithUrl);
  timers.forEach(window.clearTimeout);
});
</script>

<template>
  <div v-if="playing" :class="['section-wipe', `is-${playing.variant}`]" aria-hidden="true"
    :style="{ '--duration': `${DURATION}ms`, '--x': origin.x, '--y': origin.y }">
    <div class="wipe-edge wipe-edge-red" />
    <div class="wipe-edge wipe-edge-white" />
    <div class="wipe-screen">
      <span class="wipe-water" />
      <span class="wipe-word">{{ playing.word }}</span>
      <i v-for="n in 12" :key="n" class="bubble" :style="{ '--n': n }" />
      <p class="wipe-title">
        <span class="title-shard title-shard-blush" />
        <span class="title-shard" />
        <span class="title-text">{{ playing.title }}</span>
        <span class="title-text title-cut">{{ playing.title }}</span>
      </p>
    </div>
  </div>
</template>

<style scoped>
.section-wipe { position: fixed; inset: 0; z-index: 90; overflow: hidden; }
/* Trois calques décalés : rouge, blanc, puis l'écran bleu. */
.wipe-edge, .wipe-screen { position: absolute; inset: 0; animation: var(--shape) var(--duration) cubic-bezier(.7, 0, .3, 1) both; }
.wipe-edge-red { background: #ff2b55; animation-duration: calc(var(--duration) * .92); }
.wipe-edge-white { background: white; animation-duration: calc(var(--duration) * .96); }
.wipe-screen { overflow: hidden; background: linear-gradient(165deg, #1ca4ff 0%, #1269ff 30%, #0a2fae 65%, #050b2e); }

/* À propos : un volet oblique traverse l'écran. */
.is-about { --shape: sweep; }
/* Compétences : une lame tombe du haut. */
.is-skills { --shape: slash; }
/* Projets : une onde part du clic. */
.is-projects { --shape: ripple; }

.wipe-water { position: absolute; inset: -30%; opacity: .45; mix-blend-mode: soft-light; background:
  repeating-radial-gradient(ellipse at 30% 20%, transparent 0 30px, white 34px, transparent 40px 76px),
  repeating-radial-gradient(ellipse at 75% 65%, transparent 0 46px, #3fe0ff 50px, transparent 56px 108px);
  animation: tide var(--duration) linear both; }
.wipe-word { position: absolute; left: -2vw; bottom: -3vw; font: italic 900 33vw/.8 'Barlow Condensed', Impact, sans-serif; white-space: nowrap; color: rgb(230 251 255 / .16); animation: drift var(--duration) cubic-bezier(.2, .8, .3, 1) both; }
.bubble { position: absolute; bottom: -40px; left: calc(var(--n) * 8.3% - 5%); width: calc(8px + var(--n) * 7px % 23px); aspect-ratio: 1; border: 2px solid rgb(230 251 255 / .75); border-radius: 50%; animation: bubble var(--duration) calc(var(--n) * 53ms % 260ms) ease-in both; }

.wipe-title { position: absolute; top: 50%; left: 50%; margin: 0; padding: .08em .45em; font: italic 900 clamp(56px, 13vw, 190px)/1 'Barlow Condensed', Impact, sans-serif; text-transform: uppercase; white-space: nowrap; translate: -50% -50%; rotate: -9deg; animation: title var(--duration) cubic-bezier(.2, .8, .3, 1) both; }
.title-shard { position: absolute; inset: 0; background: white; clip-path: polygon(0 90%, 24% 46%, 100% 0, 92% 80%); }
.title-shard-blush { background: #ff5c9a; translate: .09em .08em; scale: 1.05 1.12; }
.title-text { position: relative; color: #050b2e; text-shadow: -.04em -.015em 0 #ff5c9a; }
/* Copie rouge du titre, découpée par l'éclat blanc. */
.title-cut { position: absolute; inset: 0; padding: inherit; color: #ff2b55; text-shadow: none; clip-path: polygon(0 90%, 24% 46%, 100% 0, 92% 80%); }

@keyframes sweep {
  0% { clip-path: polygon(0% 0%, 0% 0%, -30% 100%, -30% 100%); }
  38%, 64% { clip-path: polygon(0% 0%, 130% 0%, 100% 100%, -30% 100%); }
  100% { clip-path: polygon(130% 0%, 130% 0%, 100% 100%, 100% 100%); }
}
@keyframes slash {
  0% { clip-path: polygon(0% -30%, 100% -60%, 100% -60%, 0% -30%); }
  38%, 64% { clip-path: polygon(0% -30%, 100% -60%, 100% 130%, 0% 160%); }
  100% { clip-path: polygon(0% 160%, 100% 130%, 100% 130%, 0% 160%); }
}
@keyframes ripple {
  0% { clip-path: circle(0% at var(--x) var(--y)); }
  38%, 64% { clip-path: circle(150% at var(--x) var(--y)); }
  100% { clip-path: circle(0% at 100% 0%); }
}
@keyframes tide { from { transform: scale(1); } to { transform: scale(1.25) rotate(8deg); } }
@keyframes drift { from { translate: 30vw 0; } to { translate: -8vw 0; } }
@keyframes bubble { to { translate: 0 -105vh; } }
@keyframes title {
  0%, 18% { opacity: 0; transform: translateX(45vw) scale(1.5); }
  40% { opacity: 1; transform: none; }
  64% { opacity: 1; transform: translateX(-2vw); }
  84%, 100% { opacity: 0; transform: translateX(-45vw); }
}
@media print { .section-wipe { display: none; } }
</style>

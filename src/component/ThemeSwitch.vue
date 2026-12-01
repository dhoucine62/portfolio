<script setup lang="ts">
import { computed, nextTick, onUnmounted, ref } from 'vue';
import { applyTheme, theme, type Theme } from '@/theme';

// Durée totale de l'animation ; le design change au milieu, quand l'écran est couvert.
const DURATION = 1500;

const target = computed<Theme>(() => theme.value === 'classic' ? 'persona' : 'classic');
const playing = ref<Theme>();
const timers: number[] = [];

async function swap(next: Theme) {
  applyTheme(next);
  await nextTick();
  window.scrollTo({ top: 0, behavior: 'instant' });
  history.replaceState(null, '', window.location.pathname + window.location.search);
  document.getElementById('accueil')?.focus({ preventScroll: true });
}

function toggle() {
  if (playing.value) return;
  const next = target.value;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    void swap(next);
    return;
  }
  playing.value = next;
  timers.push(
    window.setTimeout(() => void swap(next), DURATION / 2),
    window.setTimeout(() => { playing.value = undefined; }, DURATION),
  );
}

// Précharge la police du grand titre pour que la première transition soit nette.
void document.fonts.load("italic 900 80px 'Barlow Condensed'");
onUnmounted(() => timers.forEach(window.clearTimeout));
</script>

<template>
  <aside class="theme-callout" aria-labelledby="theme-callout-title">
    <div class="callout-text">
      <h2 id="theme-callout-title">Pourquoi Persona&nbsp;?</h2>
      <p>
        Persona est une licence que j’apprécie énormément, surtout pour sa
        direction artistique. Ses menus de jeu, en particulier, sont pour moi
        uniques par rapport aux autres. Ils ont inspiré la seconde version de ce portfolio.
      </p>
    </div>
    <button type="button" class="theme-switch" :disabled="!!playing" @click="toggle">
      <span class="switch-gem" aria-hidden="true" />
      <span>{{ target === 'persona' ? 'Passer en mode Persona' : 'Revenir au design classique' }}</span>
      <span class="switch-arrow" aria-hidden="true">▶</span>
    </button>
  </aside>

  <Teleport to="body">
    <div v-if="playing" :class="['theme-wipe', `to-${playing}`]" :style="{ '--duration': `${DURATION}ms` }" aria-hidden="true">
      <i v-for="n in 6" :key="n" class="wipe-band" :style="{ '--n': n - 1 }" />
      <span class="wipe-shard" />
      <p class="wipe-title">
        <span>{{ playing === 'persona' ? 'Mode Persona' : 'Mode' }}</span>
        <span>{{ playing === 'persona' ? 'Activé !' : 'Classique' }}</span>
      </p>
    </div>
  </Teleport>
</template>

<style scoped>
/* Encart commun aux deux designs : il annonce le mode Persona et doit se voir. */
.theme-callout { position: relative; isolation: isolate; display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 48px; width: min(1140px, calc(100% - 40px)); margin: 40px auto 8px; padding: 40px 52px; overflow: hidden; background: #1269ff; color: white; box-shadow: 12px 12px 0 #ff2b55; }
.theme-callout::before { content: ''; position: absolute; z-index: -1; inset: 0 -8% 0 56%; background: #050b2e; border-left: 10px solid #3fe0ff; transform: skewX(-18deg); }
.callout-text h2 { display: inline-block; margin: 0 0 18px; padding: 2px 22px; background: white; color: #050b2e; box-shadow: 7px 6px 0 #ff2b55; font: italic 900 clamp(34px, 4vw, 48px)/1.15 'Barlow Condensed', Impact, sans-serif; letter-spacing: 0; text-transform: uppercase; rotate: -3deg; }
.callout-text p { max-width: 540px; margin: 0; font: 600 17px/1.65 'Barlow', Arial, sans-serif; }
.theme-switch { display: inline-flex; align-items: center; justify-content: center; gap: 18px; padding: 22px 38px; border: 0; background: white; color: #050b2e; font: italic 900 clamp(23px, 2.5vw, 30px)/1.1 'Barlow Condensed', Impact, sans-serif; text-transform: uppercase; cursor: pointer; rotate: -4deg; animation: beacon 1.8s ease-in-out infinite; transition: background .15s, color .15s, scale .2s; }
.theme-switch:hover { background: #ff2b55; color: white; scale: 1.06; animation-play-state: paused; }
.theme-switch:focus-visible { outline: 4px solid #3fe0ff; outline-offset: 12px; }
.theme-switch:disabled { cursor: wait; }
.switch-gem { width: 15px; height: 15px; flex-shrink: 0; background: #1269ff; rotate: 45deg; transition: rotate .35s, background .15s; }
.theme-switch:hover .switch-gem { background: white; rotate: 225deg; }
.switch-arrow { font: 16px sans-serif; color: #ff2b55; }
.theme-switch:hover .switch-arrow { color: white; }
@keyframes beacon {
  0%, 100% { box-shadow: 8px 7px 0 #ff2b55, 0 0 0 0 rgb(63 224 255 / .9); }
  50% { box-shadow: 12px 10px 0 #ff2b55, 0 0 0 14px rgb(63 224 255 / 0); }
}
@media (max-width: 860px) {
  .theme-callout { grid-template-columns: 1fr; justify-items: start; gap: 32px; padding: 30px 24px 36px; }
  .theme-callout::before { inset: 76% -20% -10% -20%; border-left: 0; border-top: 8px solid #3fe0ff; transform: skewY(-4deg); }
  .callout-text h2 { padding-inline: 14px; font-size: clamp(28px, 8vw, 40px); }
  .theme-switch { justify-self: center; gap: 12px; padding: 18px 22px; text-align: center; }
}
@media (prefers-reduced-motion: reduce) {
  .theme-switch { animation: none; box-shadow: 8px 7px 0 #ff2b55; }
}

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
@media print { .theme-callout, .theme-wipe { display: none; } }
</style>

<script setup lang="ts">
import { playing, toggleDesign } from '@/themeSwitch';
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
    <button type="button" class="theme-switch" :disabled="!!playing" @click="toggleDesign">
      <span class="switch-gem" aria-hidden="true" />
      <span>Passer en mode Persona</span>
      <span class="switch-arrow" aria-hidden="true">▶</span>
    </button>
  </aside>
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

@media print { .theme-callout { display: none; } }
</style>

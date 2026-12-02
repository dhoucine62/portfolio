import { nextTick, ref } from 'vue';
import { applyTheme, theme, view, type Theme } from './theme';

// Durée totale de l'animation ; le design change au milieu, quand l'écran est couvert.
export const DURATION = 1500;

export const playing = ref<Theme>();

async function swap(next: Theme) {
  view.value = '#accueil';
  history.replaceState(null, '', window.location.pathname + window.location.search);
  applyTheme(next);
  await nextTick();
  window.scrollTo({ top: 0, behavior: 'instant' });
  document.getElementById('accueil')?.focus({ preventScroll: true });
}

export function toggleDesign() {
  if (playing.value) return;
  const next: Theme = theme.value === 'classic' ? 'persona' : 'classic';
  // Précharge la police du grand titre pour que la transition soit nette.
  void document.fonts.load("italic 900 80px 'Barlow Condensed'");
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    void swap(next);
    return;
  }
  playing.value = next;
  window.setTimeout(() => void swap(next), DURATION / 2);
  window.setTimeout(() => { playing.value = undefined; }, DURATION);
}

import { ref } from 'vue';
import classicCss from './themes/classic.css?inline';
import personaCss from './themes/persona.css?inline';

export type Theme = 'classic' | 'persona';

const base = import.meta.env.BASE_URL;
const themes = {
  classic: { css: classicCss, color: '#d92d32', favicon: `${base}favicon.svg` },
  persona: { css: personaCss, color: '#050b2e', favicon: `${base}favicon-persona.svg` },
};

const views = ['#accueil', '#a-propos', '#competences', '#projets'] as const;
export type View = typeof views[number];
export const toView = (hash: string): View => views.find((v) => v === hash) ?? '#accueil';
// Écran affiché en mode Persona.
export const view = ref<View>('#accueil');

// L'ancien design est la page de base à chaque ouverture du site.
export const theme = ref<Theme>('classic');

// Une seule feuille de style est active : les deux designs partagent les mêmes noms de classes.
const style = document.createElement('style');
style.id = 'theme-style';

export function applyTheme(next: Theme) {
  theme.value = next;
  style.textContent = themes[next].css;
  if (!style.isConnected) document.head.append(style);
  document.documentElement.dataset.theme = next;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themes[next].color);
  document.querySelector('link[rel="icon"]')?.setAttribute('href', themes[next].favicon);
}

// Les modifications de CSS restent visibles en direct pendant le développement.
if (import.meta.hot) {
  import.meta.hot.accept(['./themes/classic.css?inline', './themes/persona.css?inline'], ([classic, persona]) => {
    if (classic) themes.classic.css = classic.default;
    if (persona) themes.persona.css = persona.default;
    applyTheme(theme.value);
  });
}

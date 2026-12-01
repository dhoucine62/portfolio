<script setup lang="ts">
import { onMounted, onUnmounted, ref, watch } from 'vue';
import { theme } from '@/theme';

const links = [
  { label: 'Accueil', href: '#accueil', number: '01' },
  { label: 'À propos', href: '#a-propos', number: '02' },
  { label: 'Compétences', href: '#competences', number: '03' },
  { label: 'Projets', href: '#projets', number: '04' },
];
const activeSection = ref('#accueil');
let observer: IntersectionObserver | undefined;
const cvUrl = `${import.meta.env.BASE_URL}CV_2026-11-09_Houcine_Drifi.pdf`;

function handleShortcut(event: KeyboardEvent) {
  const target = event.target;
  if (event.altKey || event.ctrlKey || event.metaKey ||
    (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)))) return;
  // event.code désigne la touche physique : en AZERTY, les chiffres demandent sinon la touche Maj.
  const digit = /^(?:Digit|Numpad)([1-4])$/.exec(event.code)?.[1];
  const link = digit ? links[Number(digit) - 1] : undefined;
  if (link) {
    event.preventDefault();
    document.querySelector<HTMLElement>(link.href)?.focus({ preventScroll: true });
    // Même chemin qu'un clic sur le menu, animation de section comprise.
    document.querySelector<HTMLAnchorElement>(`.main-nav a[href="${link.href}"]`)?.click();
  }
}
function observeSections() {
  observer?.disconnect();
  for (const link of links) {
    const section = document.querySelector(link.href);
    if (section) observer?.observe(section);
  }
}
// L'accueil est remplacé quand le design change : il faut le suivre à nouveau.
watch(theme, observeSections, { flush: 'post' });
onMounted(() => {
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) activeSection.value = `#${entry.target.id}`;
    }
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  observeSections();
  window.addEventListener('keydown', handleShortcut);
});
onUnmounted(() => {
  observer?.disconnect();
  window.removeEventListener('keydown', handleShortcut);
});
</script>

<template>
  <a class="skip-link" href="#accueil">Aller au contenu</a>
  <header class="site-header">
    <a class="brand" href="#accueil" aria-label="Houcine Drifi — accueil">
      <span v-if="theme === 'persona'" class="brand-mark" aria-hidden="true"><span>HD</span></span>
      <span v-else class="brand-mark">h<span>d</span>.</span>
      <span class="brand-caption">Houcine Drifi<span>Portfolio</span></span>
    </a>
    <nav class="main-nav" aria-label="Navigation principale">
      <a v-for="link in links" :key="link.href" :href="link.href"
        :class="['nav-link', { 'is-active': activeSection === link.href }]"
        :aria-current="activeSection === link.href ? 'location' : undefined">
        <span class="nav-number">{{ link.number }}</span><span>{{ link.label }}</span>
      </a>
    </nav>
    <a class="cv-link" :href="cvUrl" download aria-label="Télécharger mon CV au format PDF">
      Télécharger mon CV <span aria-hidden="true">↗</span>
    </a>
  </header>
</template>

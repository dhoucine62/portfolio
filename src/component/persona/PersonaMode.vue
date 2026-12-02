<script setup lang="ts">
import { computed, onMounted, onUnmounted } from 'vue';
import AccueilSection from './AccueilSection.vue';
import AProposSection from './AProposSection.vue';
import CompetencesSection from './CompetencesSection.vue';
import ProjetsSection from './ProjetsSection.vue';
import SectionTransition from '@/component/SectionTransition.vue';
import { view } from '@/theme';

const screens = {
  '#accueil': AccueilSection,
  '#a-propos': AProposSection,
  '#competences': CompetencesSection,
  '#projets': ProjetsSection,
};
const tabs = [
  { label: 'À propos', href: '#a-propos' },
  { label: 'Compétences', href: '#competences' },
  { label: 'Projets', href: '#projets' },
];
const screen = computed(() => screens[view.value]);

// 1 à 3 ouvrent une partie, Échap revient au menu : même chemin qu'un clic.
function handleShortcut(event: KeyboardEvent) {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  const digit = /^(?:Digit|Numpad)([1-3])$/.exec(event.code)?.[1];
  const href = event.key === 'Escape' ? '#accueil' : digit ? tabs[Number(digit) - 1]?.href : undefined;
  if (href) document.querySelector<HTMLAnchorElement>(`.persona a[href="${href}"]`)?.click();
}
onMounted(() => window.addEventListener('keydown', handleShortcut));
onUnmounted(() => window.removeEventListener('keydown', handleShortcut));
</script>

<template>
  <div class="persona">
    <header v-if="view !== '#accueil'" class="persona-bar">
      <a class="persona-back" href="#accueil" aria-label="Retour au menu"><span aria-hidden="true">◀</span><span class="back-label">Menu</span></a>
      <nav class="persona-tabs" aria-label="Parties du portfolio">
        <a v-for="tab in tabs" :key="tab.href" :href="tab.href" :class="['nav-link', { 'is-active': view === tab.href }]"
          :aria-current="view === tab.href ? 'page' : undefined">{{ tab.label }}</a>
      </nav>
    </header>
    <main :key="view" class="persona-view">
      <component :is="screen" />
    </main>
    <SectionTransition />
  </div>
</template>

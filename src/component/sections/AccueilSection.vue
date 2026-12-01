<script setup lang="ts">
import { ref } from 'vue';

const menu = [
  { label: 'À propos', href: '#a-propos', hint: 'Consulter mon statut.' },
  { label: 'Compétences', href: '#competences', hint: 'Voir les langages que j’apprends.' },
  { label: 'Projets', href: '#projets', hint: 'Parcourir mes projets.' },
];
const selected = ref(0);

const today = new Date();
const day = today.toLocaleDateString('fr-FR', { day: '2-digit', month: '2-digit' });
const weekday = today.toLocaleDateString('fr-FR', { weekday: 'long' });

// Les flèches déplacent le curseur tant que le focus est dans le menu.
function moveCursor(event: KeyboardEvent) {
  const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
  if (!step) return;
  event.preventDefault();
  const entries = (event.currentTarget as HTMLElement).querySelectorAll<HTMLElement>('.menu-entry');
  selected.value = (selected.value + step + menu.length) % menu.length;
  entries[selected.value]?.focus();
}
</script>

<template>
  <section id="accueil" class="hero" tabindex="-1" aria-labelledby="hero-title">
    <div class="hero-backdrop" aria-hidden="true">
      <span class="water" />
      <span class="moon" />
      <span class="slash slash-one" />
      <span class="slash slash-two" />
      <span class="watermark">MENU</span>
    </div>

    <p class="calendar" aria-hidden="true">
      <strong>{{ day }}</strong>
      <span>{{ weekday }}</span>
    </p>

    <div class="section-shell hero-layout">
      <div class="hero-copy">
        <h1 id="hero-title">
          <span class="name-first">Houcine</span>{{ ' ' }}
          <span class="name-last">Drifi</span>
        </h1>
        <p class="hero-role">Étudiant en informatique</p>
        <p class="hero-description">
          J’apprends à développer des sites web et des applications.
          Ici, je partage ce que je fais et ce que j’apprends en chemin.
        </p>
        <a class="action" href="#projets">
          Voir mes projets <span aria-hidden="true">▶</span>
        </a>
      </div>

      <nav class="game-menu" aria-label="Découvrir mon portfolio" @keydown="moveCursor">
        <a
          v-for="(item, index) in menu"
          :key="item.href"
          :href="item.href"
          :class="['menu-entry', { 'is-selected': selected === index }]"
          :style="{ '--i': index }"
          @mouseenter="selected = index"
          @focus="selected = index"
        >
          <span class="menu-label">{{ item.label }}</span>
          <!-- Copie rouge du texte, visible uniquement à l'intérieur de l'éclat blanc. -->
          <span class="menu-cut" aria-hidden="true">{{ item.label }}</span>
        </a>
        <p class="menu-hint">
          <span class="menu-hint-text">{{ menu[selected]?.hint }}</span>
          <span class="menu-keys" aria-hidden="true"><kbd>↑</kbd><kbd>↓</kbd> Choisir <kbd>↵</kbd> Valider</span>
        </p>
      </nav>
    </div>

    <div class="section-shell hero-bottom">
      <span>Développement web & applications</span>
      <a href="#a-propos">La suite juste en dessous <span aria-hidden="true">▼</span></a>
    </div>
  </section>
</template>

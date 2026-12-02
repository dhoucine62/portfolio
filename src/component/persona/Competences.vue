<script setup lang="ts">
import { computed, ref } from 'vue';
import { languages } from '@/data/portfolio';

const filters = ['Tout', 'Web', 'Applications', 'Données'] as const;
type Filter = typeof filters[number];
const selectedFilter = ref<Filter>('Tout');
type Language = typeof languages[number];
const selectedItem = ref<Language>(languages[0]!);

const isVisible = (language: Language, filter: Filter) => filter === 'Tout' || filter === language.category;
const visibleCount = computed(() => languages.filter((language) => isVisible(language, selectedFilter.value)).length);

function selectFilter(filter: Filter) {
  selectedFilter.value = filter;
  if (!isVisible(selectedItem.value, filter)) {
    selectedItem.value = languages.find((language) => isVisible(language, filter)) ?? languages[0]!;
  }
}
</script>

<template>
  <div class="skills-filter" role="group" aria-label="Filtrer les compétences">
    <button v-for="filter in filters" :key="filter" type="button" :class="{ selected: selectedFilter === filter }" :aria-pressed="selectedFilter === filter" @click="selectFilter(filter)">{{ filter }}</button>
  </div>
  <div class="skill-board">
    <ul class="skill-list" aria-label="Langages de programmation">
      <li v-for="language in languages" :key="language.label" class="skill-item"
        :class="{ 'is-filtered': !isVisible(language, selectedFilter) }">
        <button type="button" class="skill-row" :aria-pressed="selectedItem.label === language.label"
          @click="selectedItem = language" @mouseenter="selectedItem = language" @focus="selectedItem = language">
          <span class="skill-icon"><img :src="language.icon" alt="" width="28" height="28" /></span>
          <span class="skill-name">{{ language.label }}</span>
          <span class="skill-category">{{ language.category }}</span>
          <span class="skill-detail">{{ language.detail }}</span>
        </button>
      </li>
    </ul>
    <div class="skill-panel" aria-live="polite">
      <div class="skill-emblem"><img :src="selectedItem.icon" alt="" width="96" height="96" /></div>
      <h3>{{ selectedItem.label }}</h3>
      <p>{{ selectedItem.detail }}</p>
      <small>{{ visibleCount }} / {{ languages.length }} langages affichés</small>
    </div>
  </div>
</template>

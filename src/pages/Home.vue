<script setup lang="ts">
import AccueilSection from '@/component/sections/AccueilSection.vue';
import AProposSection from '@/component/sections/AProposSection.vue';
import CompetencesSection from '@/component/sections/CompetencesSection.vue';
import ProjetsSection from '@/component/sections/ProjetsSection.vue';
import AccueilClassique from '@/component/classic/AccueilClassique.vue';
import { theme } from '@/theme';
</script>

<template>
  <main>
    <AccueilSection v-if="theme === 'persona'" />
    <AccueilClassique v-else />
    <AProposSection />
    <CompetencesSection />
    <ProjetsSection />
  </main>
</template>

<script setup lang="ts">
import ThemeSwitch from '@/component/ThemeSwitch.vue';
import { theme } from '@/theme';

const currentYear = new Date().getFullYear();
</script>

<template>
  <footer class="site-footer">
    <ThemeSwitch />
    <div class="section-shell footer-content">
      <div><p>Merci d’être passé.</p><span>© {{ currentYear }} Houcine Drifi — Tous droits réservés.</span></div>
      <a href="#accueil" class="back-top">Retour en haut <span aria-hidden="true">{{ theme === 'persona' ? '▲' : '↑' }}</span></a>
    </div>
  </footer>
</template>

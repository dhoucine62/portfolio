<script setup lang="ts">
import ClassicPage from "@/component/classic/ClassicPage.vue";
import PersonaMode from "@/component/persona/PersonaMode.vue";
import ThemeWipe from "@/component/ThemeWipe.vue";
import { theme } from "@/theme";
</script>

<template>
  <PersonaMode v-if="theme === 'persona'" />
  <ClassicPage v-else />
  <ThemeWipe />
</template>

<script setup lang="ts">
import { theme } from '@/theme';
</script>

<template>
  <section
    id="a-propos"
    :class="['profile-section', { 'section-shell': theme === 'classic' }]"
    tabindex="-1"
    aria-labelledby="profile-title"
  >
    <div :class="{ 'section-shell': theme === 'persona' }">
    <div class="section-heading">
      <p class="eyebrow">{{ theme === 'persona' ? 'Statut' : '01 / À propos' }}</p>
    </div>
    <div class="profile-layout">
      <div class="profile-title-block">
        <h2 id="profile-title">Un peu <br />de <span>moi.</span></h2>
        <a
          class="text-action profile-github"
          href="https://github.com/dhoucine62"
          target="_blank"
          rel="noopener noreferrer"
        >
          Mon GitHub · dhoucine62 <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div class="profile-copy">
        <dl v-if="theme === 'persona'" class="status-card">
          <div><dt>Nom</dt><dd>Houcine Drifi</dd></div>
          <div><dt>Classe</dt><dd>Étudiant en informatique</dd></div>
          <div><dt>Entraînement</dt><dd>Java · Python · Web · Bases de données</dd></div>
        </dl>
        <p class="profile-intro">
          Ce qui me plaît dans le développement, c’est de comprendre comment
          une application fonctionne, puis d’essayer de la construire moi-même.
        </p>
        <p>
          Je suis étudiant en informatique. En formation, j’apprends notamment
          Java, Python, le développement web et les bases de données.
          À côté, j’essaie de mettre tout ça en pratique avec des projets personnels.
        </p>
      </div>
    </div>
    </div>
  </section>
</template>

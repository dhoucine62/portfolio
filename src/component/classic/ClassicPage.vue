<script setup lang="ts">
import Navbar from './Navbar.vue';
import Footer from './Footer.vue';
import GithubStats from '@/component/GithubStats.vue';
import ThemeSwitch from '@/component/ThemeSwitch.vue';
import { githubUrl, languages } from '@/data/portfolio';

const base = import.meta.env.BASE_URL;

const domains = [
  { name: 'Web', category: 'Web', text: 'Construire des pages et leurs interactions, côté navigateur comme côté serveur.' },
  { name: 'Applications', category: 'Applications', text: 'La programmation objet, la logique et les scripts.' },
  { name: 'Données', category: 'Données', text: 'Les bases de données et leurs requêtes.' },
];

const projects = [
  {
    title: 'THE Doctor Who Client Mod',
    kind: 'Mod Minecraft, projet collectif',
    text: 'Un mod Minecraft autour de Doctor Who : pilotage du TARDIS, console interactive et exploration. Un projet collectif publié sur CurseForge.',
    tools: 'Java, NeoForge, modding',
    url: 'https://www.curseforge.com/minecraft/mc-mods/tdwcm',
    link: 'Voir sur CurseForge',
    image: { src: `${base}projects/tdwcm.png`, alt: 'Deux TARDIS dans Minecraft, dont un ouvert sur son intérieur.', width: 1920, height: 1017 },
  },
  {
    title: 'PyrotechClick',
    kind: 'Jeu vidéo, Code Game Jam 2026',
    text: 'Un jeu d’action en 2D réalisé avec Godot pour la Code Game Jam 2026. Le jeu est disponible en téléchargement sur itch.io.',
    tools: 'Godot, 2D',
    url: 'https://r0-m-1.itch.io/pyrotechclick',
    link: 'Voir sur itch.io',
    image: { src: `${base}projects/pyrotechclick.png`, alt: 'Écran des commandes de PyrotechClick : déplacements, tirs et interactions à la souris.', width: 794, height: 446 },
  },
  {
    title: 'Ce portfolio',
    kind: 'Projet personnel',
    text: 'Je l’ai créé pour me présenter et rassembler mes projets. Il me sert aussi à pratiquer Vue et TypeScript, et à travailler la mise en page sur ordinateur comme sur mobile.',
    tools: 'Vue 3, TypeScript, CSS',
    url: 'https://github.com/dhoucine62/portfolio',
    link: 'Voir le code sur GitHub',
  },
];
const menu = [
  { label: 'À propos', href: '#a-propos', number: '01' },
  { label: 'Compétences', href: '#competences', number: '02' },
  { label: 'Projets', href: '#projets', number: '03' },
];
</script>

<template>
  <Navbar />
  <main>
    <section id="accueil" class="hero" tabindex="-1" aria-labelledby="hero-title">
      <div class="section-shell hero-layout">
        <h1 id="hero-title">HOUCINE <span>DRIFI<span class="name-dot">.</span></span></h1>
        <div class="hero-copy">
          <p class="hero-role">Étudiant en informatique</p>
          <p class="hero-description">
            J’apprends à développer des sites web et des applications.
            Ici, je partage ce que je fais et ce que j’apprends en chemin.
          </p>
          <a class="action action-red" href="#projets">Voir mes projets <span aria-hidden="true">↗</span></a>
        </div>
        <nav class="personal-menu" aria-label="Découvrir mon portfolio">
          <div class="menu-topline">
            <span class="triangle-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>Navigation</span>
          </div>
          <p class="menu-title" aria-hidden="true">Le menu.</p>
          <div class="menu-entries">
            <a v-for="item in menu" :key="item.href" :href="item.href" class="menu-entry">
              <span class="menu-index">{{ item.number }}</span>
              <span>{{ item.label }}</span>
              <span class="menu-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
          <p class="menu-footnote">Houcine Drifi · Portfolio</p>
        </nav>
      </div>
    </section>

    <div class="ribbon" aria-hidden="true">
      <p>Développement web & applications <i>▲</i> Java <i>▲</i> Python <i>▲</i> TypeScript <i>▲</i> SQL</p>
    </div>

    <section id="a-propos" class="about section-shell" tabindex="-1" aria-labelledby="about-title">
      <p class="eyebrow">01 / À propos</p>
      <h2 id="about-title">Un peu <br />de <span>moi.</span></h2>
      <p class="about-quote">
        Ce qui me plaît dans le développement, c’est de comprendre comment une application
        fonctionne, puis d’essayer de la construire moi-même.
      </p>
      <div class="about-copy">
        <p>
          Je suis étudiant en informatique. En formation, j’apprends notamment Java, Python,
          le développement web et les bases de données.
        </p>
        <p>À côté, j’essaie de mettre tout ça en pratique avec des projets personnels.</p>
        <a class="text-action" :href="githubUrl" target="_blank" rel="noopener noreferrer">Mon GitHub · dhoucine62 <span aria-hidden="true">↗</span></a>
      </div>
    </section>

    <section id="competences" class="skills" tabindex="-1" aria-labelledby="skills-title">
      <div class="section-shell">
        <p class="eyebrow">02 / Compétences</p>
        <div class="section-head">
          <h2 id="skills-title">Ce que <span>j’apprends.</span></h2>
          <p>Des langages vus en cours ou essayés dans mes projets. Je continue à les pratiquer.</p>
        </div>
        <div class="domains">
          <div v-for="domain in domains" :key="domain.name" class="domain">
            <h3>{{ domain.name }}</h3>
            <p>{{ domain.text }}</p>
            <ul>
              <li v-for="language in languages.filter((l) => l.category === domain.category)" :key="language.label">
                <img :src="language.icon" alt="" width="30" height="30" />
                <span>{{ language.label }}<small>{{ language.detail }}</small></span>
              </li>
            </ul>
          </div>
        </div>
        <p class="note">En ce moment, j’expérimente aussi <strong>Vue</strong> et <strong>React</strong> pour les interfaces web.</p>
      </div>
    </section>

    <section id="projets" class="projects section-shell" tabindex="-1" aria-labelledby="projects-title">
      <p class="eyebrow">03 / Projets</p>
      <h2 id="projects-title">Ce que <span>je fais.</span></h2>
      <article v-for="(project, index) in projects" :key="project.title" class="project">
        <span class="project-number" aria-hidden="true">0{{ index + 1 }}</span>
        <a class="project-visual" :href="project.url" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
          <img v-if="project.image" v-bind="project.image" loading="lazy" />
          <span v-else class="project-preview">
            <span class="preview-top">hd.<span>Mon portfolio</span></span>
            <span class="preview-title">HOUCINE<br /><span>DRIFI.</span></span>
            <span class="preview-bottom">Étudiant en informatique <span>↗</span></span>
          </span>
        </a>
        <div class="project-info">
          <p class="project-meta">{{ project.kind }}</p>
          <h3>{{ project.title }}</h3>
          <p>{{ project.text }}</p>
          <p class="project-tools">{{ project.tools }}</p>
          <a class="text-action" :href="project.url" target="_blank" rel="noopener noreferrer">{{ project.link }} <span aria-hidden="true">↗</span></a>
        </div>
      </article>
      <GithubStats />
    </section>

    <ThemeSwitch />
  </main>
  <Footer />
</template>

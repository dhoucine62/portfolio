# Portfolio — Houcine Drifi

[![GitHub Pages](https://github.com/dhoucine62/portfolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/dhoucine62/portfolio/actions/workflows/deploy.yml)

Mon portfolio personnel, développé avec Vue 3 et TypeScript. J’y présente ma formation en informatique, mes compétences et mes projets.

**Lien pour ouvrir le portfolio : [hdrifi.fr](https://hdrifi.fr)**


## Technologies

Vue 3 · TypeScript · Vite · Tailwind CSS

## Lancer le projet

Prérequis : **Node.js 22.18+ (branche 22) ou 24.12+**, et npm. Le workflow de déploiement utilise Node.js 24.

```sh
git clone https://github.com/dhoucine62/portfolio.git
cd portfolio
npm ci
npm run dev
```

Ouvrir l’adresse indiquée par Vite, généralement `http://localhost:5173/`.

## Vérifier et compiler

```sh
# Vérification TypeScript et compilation de production
npm run build

# Aperçu local du site compilé
npm run preview
```

La compilation produit le dossier `dist/`. Pour lancer uniquement la vérification TypeScript :

```sh
npm run type-check
```

## Organisation

```text
.github/workflows/deploy.yml                  Vérification et déploiement GitHub Pages
src/pages/Home.vue                           Assemblage des sections
src/component/sections/AccueilSection.vue      Accueil et menu
src/component/sections/AProposSection.vue      Présentation
src/component/sections/CompetencesSection.vue  Section compétences
src/component/sections/ProjetsSection.vue      Projets et statistiques GitHub
src/component/                              Composants communs
src/component/classic/                      Variantes propres au design classique
src/component/SectionTransition.vue         Animations entre sections (mode Persona)
src/component/ThemeSwitch.vue               Bouton et animation de changement de design
src/theme.ts                                Design actif (classique par défaut)
src/themes/classic.css                      Styles du design classique
src/themes/persona.css                      Styles du mode jeu vidéo
public/icon/                                Icônes des langages
public/fonts/                               Police locale et licence
public/projects/                            Captures et sources des visuels
```

Les captures des projets et leurs sources sont documentées dans [public/projects/README.md](public/projects/README.md). La police du design classique est distribuée avec sa [licence SIL Open Font License](public/fonts/OFL-BarlowCondensed.txt). Les polices Barlow et Barlow Condensed du mode jeu vidéo sont installées via les paquets [Fontsource](https://fontsource.org/) et distribuées sous licence SIL Open Font License.

## Droits d’utilisation

© 2026 Houcine Drifi — **Tous droits réservés (All Rights Reserved / ARR)**.

Le code, le design et les contenus originaux du portfolio ne sont pas proposés sous licence libre. Leur réutilisation nécessite mon autorisation écrite préalable, sous réserve des droits prévus par la loi et des conditions de la plateforme d’hébergement. Voir le fichier [LICENSE](LICENSE).

Les dépendances, polices, icônes et captures de projets conservent leurs propres licences et les droits de leurs auteurs.

Références : [déploiement Vite sur GitHub Pages](https://vite.dev/guide/static-deploy.html#github-pages) et [workflows GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

# Studio Eight — site vitrine

Site vitrine one-page pour **Studio Eight**, nail artist & prothésiste
ongulaire à Lille (Gel X, gainage, press-on). Démo destinée à un déploiement
Cloudflare Pages.

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (config CSS-first dans `src/index.css`)
- [Radix UI](https://www.radix-ui.com/) (`Dialog` pour la visionneuse du portfolio)
- Aucune librairie d'animation : reveals au scroll et micro-interactions en CSS pur

## Commandes

```bash
npm install
npm run dev       # serveur de développement
npm run build     # build de production dans dist/
npm run preview   # sert le build localement
npm run lint      # oxlint
```

## Contenu

- `src/data/site.js` — coordonnées, réseaux sociaux, prestations.
- `src/data/portfolio.js` — métadonnées du portfolio (généré à partir du
  corpus réel fourni par le studio).
- `src/data/videos.js` — extraits vidéo secondaires.
- `public/portfolio`, `public/video` — médias réels (Instagram du studio),
  optimisés en WebP / MP4 compressé.

**Règle stricte : aucune donnée fictive.** Adresse précise, horaires,
tarifs, avis clients : tout ce qui n'est pas confirmé par le studio est
volontairement absent (pas de placeholder inventé). Le contact se fait via
Instagram tant qu'aucun outil de réservation n'est confirmé.

## Déploiement

Projet statique, compatible Cloudflare Pages (build command `npm run
build`, output directory `dist`). Le déploiement effectif reste une étape
séparée, à réaliser sur instruction explicite.

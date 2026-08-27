# Studio Eight — site vitrine

Site vitrine one-page pour **Studio Eight**, nail artist & prothésiste
ongulaire à Lille (Gel X, gainage, press-on). Démo destinée à un déploiement
Cloudflare Pages.

## Stack

- [Vite](https://vite.dev/) + [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (config CSS-first dans `src/index.css`)
- [Framer Motion](https://motion.dev/) pour le carrousel 3D du portfolio
  (`src/components/ui/3d-carousel.jsx`, adapté de
  [cult-ui](https://21st.dev/@cult-ui/components/3d-carousel))
- Le reste (reveals au scroll, micro-interactions) est en CSS pur, sans
  librairie
- Alias `@/` → `src/` (voir `vite.config.js` / `jsconfig.json`)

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
- `src/components/Avatar.jsx` — photo de profil de la nail artist (section
  "Le studio" + footer). Le fichier réel n'est pas encore fourni : déposer
  `src/assets/profile.jpg` (`.jpeg`/`.png`/`.webp` acceptés aussi) suffit à
  le faire apparaître, sans autre changement de code — `import.meta.glob`
  le détecte automatiquement. En son absence, un placeholder neutre
  (monogramme "SE", étiqueté "Photo à venir") s'affiche à la place ; jamais
  de silhouette générique ou de photo stock.

**Règle stricte : aucune donnée fictive.** Adresse précise, horaires,
tarifs, avis clients : tout ce qui n'est pas confirmé par le studio est
volontairement absent (pas de placeholder inventé). Le contact se fait via
Instagram tant qu'aucun outil de réservation n'est confirmé.

## Déploiement

Projet statique, compatible Cloudflare Pages (build command `npm run
build`, output directory `dist`). Le déploiement effectif reste une étape
séparée, à réaliser sur instruction explicite.

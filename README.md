# iClinique v2

Site vitrine statique pour **iClinique** — centre de réparation Apple indépendant à
Bruxelles (iPhone, iPad, MacBook, iMac). Construit en HTML + Tailwind CSS, sans build step.

## Pages

| Fichier | Description |
| --- | --- |
| `index.html` | Accueil — hero, sélection d'appareil, mission, pannes courantes, localisation |
| `iphone.html` | Réparation iPhone — services, grille tarifaire (`#pricing`), flow de réservation (`#start`) |
| `contact.html` | Contact — adresse, carte, fiche client, FAQ |

## Thème partagé

- `assets/theme.js` — configuration Tailwind (couleurs, typographie, spacing) issue du
  design system « Modern Technical Excellence ».
- `assets/theme.css` — styles custom mutualisés (`glass-card`, `gradient-mesh`,
  `bento-card`, indicateurs d'étapes du flow, bouton WhatsApp flottant…).

Polices : **Hanken Grotesk** (titres) + **Inter** (corps), via Google Fonts.
Icônes : **Material Symbols Outlined**.

## Lancer en local

Tailwind est chargé via le Play CDN, aucune installation n'est requise. Ouvrez
directement un fichier dans le navigateur, ou servez le dossier :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

> Le CDN Tailwind est destiné au prototypage. Pour la production, prévoir un build
> Tailwind (CLI/PostCSS) afin de purger le CSS et supprimer l'avertissement console.

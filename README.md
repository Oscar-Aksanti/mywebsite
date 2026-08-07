# Site personnel — Oscar Aksanti / DataLendo

Next.js 14 (App Router) + Tailwind CSS + Framer Motion.

## Développement

```bash
npm install
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000).

## Où éditer le contenu

Aucune base de données — tout le contenu vit dans quelques fichiers texte :

- **Textes (FR/EN)** : `src/lib/i18n/fr.json` et `src/lib/i18n/en.json` — un objet par section (hero, about, formations, offres, contact...). Modifie directement les valeurs.
- **Liens externes** (YouTube, checkout, réseaux sociaux) : `src/lib/data/links.ts`
- **Formations** (vidéos, durées, miniatures) : `src/lib/data/formations.ts` — ajoute un objet pour ajouter une formation, ajoute la traduction du titre correspondante dans `fr.json`/`en.json` sous `formations.items.<id>.title`.
- **Offres payantes** (prix, lien de paiement) : `src/lib/data/offres.ts`
- **Témoignages** (captures d'écran) : `src/lib/data/testimonials.ts` + images dans `public/images/testimonials/`
- **Compteurs animés** : `src/lib/data/stats.ts`
- **Images** : `public/images/` — remplace un fichier en gardant le même nom pour le mettre à jour partout.

## Formulaire de contact

Aucun service tiers : le bouton "Envoyer" ouvre l'application email du visiteur avec un brouillon pré-rempli (`mailto:`) adressé à `oscaraksanti@gmail.com`. L'envoi se fait depuis la boîte du visiteur — rien ne transite par un serveur.

## Déploiement

Voir les instructions fournies séparément pour connecter le repo à Vercel et le domaine Hostinger.

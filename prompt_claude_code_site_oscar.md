# PROMPT POUR CLAUDE CODE — Site web personnel Oscar Aksanti

Copie-colle tout ce qui suit dans Claude Code (terminal, VS Code, ou l'app desktop).

---

## CONTEXTE DU PROJET

Je veux que tu construises mon site web personnel, professionnel et vendeur. Je m'appelle **Oscar Aksanti**, ingénieur informatique congolais, formateur en Data & IA. Ma marque à mettre en avant est **DataLendo** — c'est elle qui doit apparaître partout sur le site (logo, footer, mentions). **N'utilise jamais le nom "formations4data" nulle part sur le site**, même dans le texte de présentation ou les métadonnées. Le site doit :
1. Me présenter et vendre mes compétences/expertise (personal branding fort)
2. Donner accès **gratuitement** à mes formations complètes sur YouTube
3. Mettre en avant et vendre mes **offres payantes** (certification, accompagnement, parcours complet) avec liens de paiement directs
4. Montrer mon portfolio, mon GitHub, et me positionner comme disponible pour des missions freelance
5. Faciliter le contact

Le site sera déployé sur **Vercel**, avec le nom de domaine (géré/acheté sur Hostinger) connecté à Vercel via les DNS. Ça veut dire que tu peux utiliser **Next.js pleinement** (SSR, Image Optimization, etc.) sans contrainte d'export statique — Vercel gère tout ça nativement.

## STACK TECHNIQUE

- **Next.js 14 (App Router)** + **Tailwind CSS** + **Framer Motion** pour les animations/interactivité
- Déploiement natif sur Vercel — pas de contrainte d'export statique, tu peux utiliser `next/image`, les Server Components, etc. normalement
- Pas de base de données — contenu en dur ou en fichiers JSON/MDX locaux. Formulaire de contact via Formspree ou une API route Next.js simple (avec envoi par email via Resend ou équivalent)
- Police via Google Fonts (`next/font`), images optimisées automatiquement par Next.js, lazy loading

## SYSTÈME DE DESIGN — EXIGENCE CENTRALE : NE PAS AVOIR L'AIR "FAIT PAR UNE IA"

**Contrainte non négociable : le site doit avoir l'air conçu par un vrai designer UI/UX senior, pas généré. Thème clair (light), pas de fond sombre.**

Avant d'écrire une seule ligne de CSS, fais un vrai travail de direction artistique :

1. **Évite absolument les trois patterns visuels qui trahissent instantanément un design généré par IA** :
   - Fond crème chaud + accent terracotta + police serif display à fort contraste (le combo "IA" par excellence)
   - Fond quasi-noir avec un seul accent néon/vert acide
   - Layout façon "broadsheet" avec filets fins et colonnes façon journal
2. **Construis une vraie identité visuelle propre à DataLendo**, pas un template. Palette de base : blanc/off-white réel (pas crème), avec l'encre foncée `#121821` réservée au texte et aux structures (pas en fond de section), et le terracotta `#D97757` / l'amber `#F2A93B` utilisés avec parcimonie, uniquement comme accents fonctionnels (boutons, liens actifs, petits highlights) — jamais en aplat de grande surface.
3. **Trouve un signature element unique** lié au sujet réel du site (la data) : par exemple, une visualisation animée en hero qui transforme visuellement un tableau de données brut/chaotique en graphique clair et lisible (au chargement ou au scroll) — une métaphore littérale de ce qu'Oscar fait pour ses apprenants. Développe cette idée ou une meilleure, mais aie UN élément mémorable et arrête-toi là — pas de décoration en plus.
4. **Typographie avec du caractère** : choisis une paire display/texte qui n'est pas le choix par défaut (évite Inter partout). `Space Grotesk` ou `IBM Plex Sans` pour les titres avec une vraie hiérarchie de tailles, `Plus Jakarta Sans` pour le corps, `IBM Plex Mono` réservé aux chiffres/labels techniques (badges de durée, stats).
5. **Restraint sur les animations** : privilégie un ou deux moments orchestrés (ex: la révélation du hero, un scroll-reveal cohérent) plutôt que des micro-animations partout — trop d'animation est justement ce qui fait "IA".
6. **Grille et composition asymétriques**, pas tout centré avec des cartes à coins arrondis et ombre partout. Utilise de vraies marges éditoriales, un alignement de grille visible, de l'espace négatif intentionnel.

Avant de coder, écris et montre-moi ton plan de design (palette en 4-6 couleurs nommées, typographies, concept de layout en wireframe ASCII, et le "signature element" choisi) — je veux valider la direction avant que tu construises.

## BILINGUE — COMPORTEMENT PRÉCIS

- Langue par défaut : **français**
- Si la langue du navigateur de la personne est anglaise (`navigator.language` commence par "en"), afficher automatiquement la version **anglaise** au premier chargement
- Un sélecteur de langue (FR/EN) doit rester visible et permutable manuellement à tout moment (dans le header, persistant via localStorage)
- Toutes les sections doivent avoir leur contenu traduit — utilise un système de dictionnaire de traduction simple (fichiers `fr.json` / `en.json`) plutôt que du texte en dur, pour que je puisse éditer facilement plus tard

## STRUCTURE DU SITE — PAGE UNIQUE (one-page scroll) avec ancres de section

### 1. HEADER / NAVIGATION
Sticky, fond transparent qui devient opaque au scroll. Logo texte "Oscar Aksanti" ou monogramme "OA". Liens d'ancre : Accueil, À propos, Formations gratuites, Offres, Portfolio, Contact. Sélecteur de langue FR/EN. Bouton CTA visible "Me contacter" ou "Voir les offres".

### 2. HERO (section d'accueil)
Fond avec le pattern dot-grid. Grand titre avec ma tagline :

> **FR** : "J'ai appris la data en galérant. Aujourd'hui, je forme des milliers de jeunes africains à ne pas avoir à galérer comme moi."
> **EN** : "I learned data the hard way. Today, I train thousands of young Africans so they don't have to."

Sous-titre : ingénieur informatique, formateur Data & IA, fondateur de **DataLendo**. Deux CTA : "Voir mes formations gratuites" (scroll vers section formations) et "Travailler avec moi" (scroll vers contact). Utilise `oscar-photo-officielle.png` (voir section Images ci-dessous) à droite ou en composition asymétrique avec le texte — c'est une vraie photo pro haute résolution, traite-la avec soin (pas de filtre dégradé lourd dessus, garde ses proportions, éventuellement un léger recadrage ou un cadre géométrique discret cohérent avec le signature element choisi).

Compteurs animés juste en dessous du hero : 23 000+ abonnés YouTube · 7 000+ LinkedIn · 20 000+ membres communauté · 1 000+ certifiés.

### 3. À PROPOS
Reprendre ce texte (traduire en anglais aussi) :

**FR :**
"Je suis né à Bukavu, en République Démocratique du Congo. Ingénieur en Génie Informatique (ISPT-Bukavu, 2019), je voulais devenir développeur fullstack. La vie en a décidé autrement — mais dans la bonne direction.

Ce qu'on me demandait, ce n'était pas du code : c'était de comprendre des données. Un tableau Excel, une analyse Stata pour un médecin, une visualisation Power BI pour une entreprise. J'ai appris en répondant à ces demandes, une par une. Puis un groupe de 20 personnes m'a payé pour une formation Excel — et j'ai gagné en une session plus que mon salaire mensuel. Ce jour-là, j'ai su ce que je voulais construire.

Je forme depuis en français — Excel, SQL, Power BI, Python, R, et aujourd'hui l'IA appliquée à l'analyse de données. Je construis aujourd'hui **DataLendo**, ma plateforme pour aller plus loin que la formation seule.

Ma mission : former 1 million de jeunes africains à la data et l'intelligence artificielle d'ici 2040."

Prévois un composant `Testimonial` prêt à recevoir un témoignage d'apprenant (capture d'écran ou citation texte) dès que je le fournis — pour l'instant laisse la section masquée ou avec un exemple générique clairement marqué comme placeholder dans les commentaires du code.

### 4. FORMATIONS GRATUITES (section clé — accès direct)
Bandeau/CTA d'ouverture de section : bouton principal **"S'inscrire gratuitement"** → https://formations4data.systeme.io/inscrivez-vous-gratuitement (ouvre dans un nouvel onglet). C'est le point d'entrée pour capter l'email des visiteurs avant qu'ils accèdent aux formations — mets-le bien en évidence, en haut de la section, pas noyé dans la grille de cartes.

*(Note technique : cette URL contient le domaine backend "formations4data.systeme.io" — c'est uniquement l'adresse de destination du formulaire d'inscription, elle n'apparaît nulle part comme texte visible sur le site, donc ça ne contredit pas la consigne de marque DataLendo. Utilise un texte de bouton neutre comme "S'inscrire gratuitement" ou "Accéder aux formations", jamais le nom du domaine.)*

Ensuite, grille de cartes (2-4 colonnes responsive), une carte par formation. Chaque carte : thumbnail YouTube en vignette (voir section Images), titre, durée, badge "Gratuit + Certificat" si applicable, bouton "Regarder sur YouTube" qui ouvre le lien dans un nouvel onglet.

Contenu des 8 cartes :

| Titre | Durée | Lien |
|---|---|---|
| Excel pour l'Analyse des Données — Cours Complet | 10h | https://youtu.be/saGefucxol4 |
| Maîtrise SQL en 10 Heures — De Zéro à Pro | 10h | https://youtu.be/8EXbMYHL8xw |
| Power BI Masterclass — Débutant à Expert | 19h | https://youtu.be/rhE7Ab_sBTo |
| Python pour la Data — De Zéro à Expert | 17h | https://youtu.be/2i3GUkozQ3c |
| Claude pour l'Analyse de Données — Formation Complète | — | https://youtu.be/Z1Y41sOVWyQ |
| Statistiques — Formation Complète pour l'Analyse de Données | 5h | https://youtu.be/N5jYvSw6PgI |
| Tableau pour la Data Visualization — Cours Complet | 10h | https://youtu.be/2dJf09xQ3hk |
| Apprendre R de A à Z | 12h | https://youtu.be/XB-yuKoqlho |

Bouton en fin de section : "Voir toute la chaîne YouTube" → lien vers ma chaîne.

### 5. OFFRES PAYANTES (section la plus importante pour la conversion — à soigner particulièrement)
Titre de section : "Deviens Data Analyst — ton choix, ton niveau" (FR) / "Become a Data Analyst — your path, your pace" (EN). Trois cartes de pricing côte à côte (empilées en mobile), carte du milieu légèrement mise en avant visuellement (badge "Le plus choisi" ou élévation/scale légère) :

**Carte 1 — Certification / Module — 27$**
Paiement unique. Inclus : accès au module de ton choix, projets pratiques inclus, accès au groupe privé, réponses en direct, certificat du module.
Idéal si : tu veux découvrir la data sérieusement et avancer sans stress.
Bouton CTA "Je choisis cette offre" → https://vjiegixw.mychariow.shop/prd_5i0ka1/checkout

**Carte 2 — Accompagnement personnalisé — 97$** *(mettre en avant)*
Paiement unique. Inclus : tout ce qui est dans l'offre 27$, jusqu'à 10 séances individuelles (1-à-1), suivi personnalisé & corrections de projets, certificat du module.
Idéal si : tu veux comprendre vite, progresser efficacement et ne plus être bloqué.
Bouton CTA → https://vjiegixw.mychariow.shop/prd_mdjoug/checkout

**Carte 3 — Parcours Data Analyst complet — 297$**
Paiement unique. Inclus : tous les modules (SQL, Python, Excel, Power BI), 15+ projets pratiques, IA, Git/GitHub, LinkedIn, Freelance & Portfolio, accompagnement personnalisé jusqu'à la première opportunité, certification finale.
Idéal si : tu veux sortir prêt à postuler ou facturer tes compétences.
Bouton CTA → https://vjiegixw.mychariow.shop/prd_3hyo4x/checkout

Chaque bouton CTA ouvre le lien de checkout dans un nouvel onglet (`target="_blank"`, `rel="noopener"`).

### 6. PORTFOLIO & GITHUB
Deux cartes ou un bloc double : "Voir mon portfolio" → https://portfolio-three-mauve-2st2clnd2x.vercel.app/ et "Voir mon GitHub" → https://github.com/Oscar-Aksanti. Icônes clairs, ouverture en nouvel onglet.

### 7. DISPONIBLE EN FREELANCE
Bloc court et direct : "Je suis disponible pour des missions freelance en analyse de données, dashboards Power BI/Tableau, automatisation Python, et formation d'équipes." CTA vers la section contact.

### 8. CONTACT
Formulaire simple (nom, email, message) via Formspree ou API route Next.js, PLUS liens directs affichés clairement (icônes propres, pas d'émojis) :
- Email : `oscaraksanti@gmail.com`
- WhatsApp : `https://wa.me/243971601855`
- LinkedIn : `https://www.linkedin.com/in/oscar-aksanti/`
- YouTube : `https://youtube.com/@oscaraksanti`
- Telegram : `https://t.me/oscaraksanti`

### 9. FOOTER
Logo "DataLendo", liens de navigation rapide, réseaux sociaux (icônes vers les liens ci-dessus), mention "© 2026 Oscar Aksanti — DataLendo", sélecteur de langue également disponible ici.

## IMAGES ET ASSETS VISUELS

Place tous les visuels fournis dans `/public/images/` avec des noms clairs. Utilise-les ainsi pour rendre le site vivant plutôt que générique :

- **`oscar-photo-officielle.png`** — photo professionnelle haute résolution d'Oscar (1200×1200px, fond blanc/clair), fournie et validée. C'est LA photo principale à utiliser dans le hero, et à décliner en plus petit format pour l'avatar/header si besoin. Utilise aussi une version recadrée en carré pour le favicon (`favicon.ico` / `apple-touch-icon.png`).
- **Miniatures des 8 formations** : récupère automatiquement les thumbnails YouTube haute résolution via l'URL `https://img.youtube.com/vi/{VIDEO_ID}/maxresdefault.jpg` (extraire `{VIDEO_ID}` de chaque lien fourni plus bas) — pas besoin de fichiers séparés, ça donne un rendu propre et à jour automatiquement.
- Si je fournis plus tard des captures d'écran de témoignages d'apprenants, prévois un composant `Testimonial` réutilisable (photo/capture + nom + citation courte) dans la section À propos ou juste avant la section Offres — c'est un fort levier de conversion, à garder même si le contenu arrive plus tard.
- **N'utilise pas** l'ancien logo "Eurêka Services" — la marque à afficher est désormais **DataLendo** uniquement. Si je n'ai pas encore de logo DataLendo, utilise un simple lockup typographique ("DataLendo" en Space Grotesk, poids bold) en attendant le vrai logo.

## INSTRUCTIONS TECHNIQUES FINALES

- Site entièrement responsive (mobile-first)
- Performance : Lighthouse 90+ sur toutes les métriques, images en lazy-load, fonts en `font-display: swap`
- SEO : meta title/description en FR et EN, Open Graph tags pour le partage sur réseaux sociaux, favicon
- Accessibilité : contrastes suffisants (vérifier terracotta/amber sur fond foncé), alt text sur toutes les images, navigation au clavier fonctionnelle
- Structure de fichiers claire et commentée pour que je puisse éditer moi-même le contenu plus tard sans casser le design
- À la fin, donne-moi les instructions exactes pour déployer sur Vercel (connexion du repo GitHub à Vercel, variables d'environnement si besoin pour le formulaire de contact) et pour connecter mon nom de domaine (acheté/géré sur Hostinger) à Vercel via les enregistrements DNS

Construis-moi ce site maintenant, section par section, en commençant par la structure du projet et le système de design, puis en remplissant le contenu.

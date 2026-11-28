# Iqra — Chaque lettre éclaire ton chemin
**Apprendre · Lire · Écrire · Comprendre**

Ce dossier contient tout le code source de l'application Iqra, prête à être :
mise sur **GitHub** → reliée à **Supabase** (comptes et progression) → mise en ligne sur **Vercel** → installée sur **iPhone et Android** (PWA).

Le design est strictement celui de la maquette (voir `design-reference/Iqra.dc.html`).

---

## Ce qui est inclus

| Dossier / fichier | Rôle |
|---|---|
| `src/` | Code de l'application (React + TypeScript) |
| `src/screens/` | Un fichier par écran : Accueil, Apprendre, Niveau, Alphabet, Fiche lettre, Quiz, Résultat, Écrire, Réviser, Profil, Lecture (Coran/douas), Compte |
| `src/lib/engine.ts` | Contenus pédagogiques et générateurs d'exercices |
| `src/lib/cloud.ts` | Connexion Supabase |
| `public/icons/` | Icônes de l'app (écran d'accueil, PWA, favicon) |
| `resources/` | Logo original, logo 1024 px, icône carrée 1024 px pour les stores |
| `supabase/schema.sql` | Création des tables et de la sécurité dans Supabase |
| `design-reference/` | La maquette d'origine, pour référence |
| `CLAUDE.md` | Consignes pour Claude Code |

### Fonctionnel dès maintenant
Tous les écrans et parcours de la maquette, la progression enregistrée sur l'appareil, et — une fois Supabase connecté — la création de compte, la connexion, le mot de passe oublié, la sauvegarde de la progression dans le cloud, la synchronisation entre appareils et l'enregistrement de chaque résultat d'exercice. Installation sur l'écran d'accueil et fonctionnement hors ligne (sauf audio du Coran).

### Pas encore développé (affiché honnêtement dans l'app)
- **Voix native enregistrée** : les lettres, mots et douas utilisent la voix arabe de synthèse du téléphone. Il faut des enregistrements audio pour la remplacer.
- **Rappels quotidiens** : l'heure est enregistrée mais aucune notification n'est envoyée pour l'instant.
- **Ordre des traits** dans l'atelier d'écriture : la correction compare la forme, pas l'ordre des traits.
- **Paiement / abonnement**.
- **Version App Store / Google Play** (voir étape 7).

---

## Avant de commencer : 3 comptes gratuits
Créez-les avec la même adresse e-mail, cela simplifie tout.
1. **GitHub** — https://github.com/signup (stocke le code)
2. **Supabase** — https://supabase.com → *Start your project* → se connecter avec GitHub (base de données et comptes)
3. **Vercel** — https://vercel.com/signup → *Continue with GitHub* (met l'app en ligne)

> Bon à savoir : l'offre gratuite de Vercel (Hobby) est réservée à un usage non commercial. Quand Iqra deviendra payante, passez à Vercel Pro ou utilisez Netlify / Cloudflare Pages, gratuits même pour un usage commercial, avec exactement les mêmes réglages. Un projet Supabase gratuit est mis en pause après environ une semaine sans aucune activité ; il se relance d'un clic depuis le tableau de bord.

---

## Étape 1 — Mettre le code sur GitHub (sans rien installer)
1. Sur github.com, cliquez sur **+** (en haut à droite) → **New repository**.
2. Nom : `iqra`. Cochez **Private**. Ne cochez rien d'autre. Cliquez **Create repository**.
3. Sur la page qui s'affiche, cliquez sur le lien **uploading an existing file**.
4. Ouvrez le dossier `iqra-app` sur votre ordinateur, **sélectionnez tout son contenu** (pas le dossier lui-même : `package.json` doit être à la racine) et glissez-le dans la page.
5. Attendez la fin du chargement, puis cliquez **Commit changes**.
6. Vérifiez que vous voyez bien `package.json`, `index.html`, `src`, `public`… à la racine du dépôt.

## Étape 2 — Préparer Supabase
1. Sur supabase.com : **New project**. Nom : `iqra`. Choisissez un mot de passe de base de données (notez-le), région **West EU (Paris)** ou **Central EU (Frankfurt)**. Plan **Free**. **Create new project**, attendez 1 à 2 minutes.
2. Menu de gauche → **SQL Editor** → **New query**. Ouvrez le fichier `supabase/schema.sql`, copiez tout son contenu, collez-le, cliquez **Run**. Le message « Success » doit apparaître.
3. Menu de gauche → **Project Settings** (roue dentée) → **API** (ou *Data API* / *API Keys* selon la version). Notez deux valeurs :
   - **Project URL** (ressemble à `https://abcd1234.supabase.co`)
   - **anon public key** (longue suite de caractères). C'est la clé publique, prévue pour être dans l'app. Ne copiez jamais la clé `service_role`.
4. Menu de gauche → **Authentication** → **Sign In / Providers** → vérifiez que **Email** est activé.

## Étape 3 — Mettre en ligne sur Vercel
1. Sur vercel.com : **Add New…** → **Project** → choisissez le dépôt `iqra` → **Import**.
2. *Framework Preset* : **Vite** (détecté automatiquement). Ne touchez pas au reste.
3. Ouvrez **Environment Variables** et ajoutez :
   - Nom `VITE_SUPABASE_URL` → valeur : votre Project URL
   - Nom `VITE_SUPABASE_ANON_KEY` → valeur : votre anon public key
4. Cliquez **Deploy**. Après 1 à 2 minutes, Vercel affiche l'adresse de votre app (par exemple `https://iqra-xxxx.vercel.app`). Notez-la.

## Étape 4 — Relier Supabase à l'adresse de l'app
Indispensable pour les e-mails de confirmation et de mot de passe oublié.
1. Supabase → **Authentication** → **URL Configuration**.
2. **Site URL** : collez l'adresse Vercel (ex. `https://iqra-xxxx.vercel.app`).
3. **Redirect URLs** → **Add URL** : la même adresse suivie de `/**` (ex. `https://iqra-xxxx.vercel.app/**`). Enregistrez.
4. Testez : ouvrez l'app → **Profil** → **Créer un compte**. Vous recevez un e-mail de confirmation ; cliquez le lien, vous revenez dans l'app connectée.
5. Contrôle : Supabase → **Table Editor** → `progress` contient une ligne à votre nom ; `exercise_results` se remplit à chaque quiz terminé.

> Les e-mails envoyés par défaut par Supabase sont limités à quelques-uns par heure : suffisant pour tester. Avant le lancement public, branchez un service d'envoi d'e-mails (Resend, Brevo… offres gratuites) dans **Authentication → Emails → SMTP Settings**, et traduisez les modèles d'e-mails en français dans **Email Templates**.

## Étape 5 — Installer l'app sur un téléphone
- **iPhone** : ouvrez l'adresse dans **Safari** → bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**.
- **Android** : ouvrez l'adresse dans **Chrome** → menu **⋮** → **Installer l'application** (ou *Ajouter à l'écran d'accueil*).

L'app s'ouvre en plein écran avec l'icône Iqra. Chaque nouvelle version publiée sur Vercel se met à jour automatiquement.

## Étape 6 — Un nom de domaine (facultatif, ~10 €/an)
Achetez par exemple `iqra-app.fr` chez OVH, Gandi ou directement dans Vercel. Vercel → votre projet → **Settings** → **Domains** → **Add**, suivez les instructions. Puis remplacez l'adresse dans Supabase (étape 4).

## Faire évoluer l'app avec Claude Code
1. Installez **Claude Code** (https://claude.com/claude-code) et **GitHub Desktop** (https://desktop.github.com).
2. Dans GitHub Desktop : **File → Clone repository** → `iqra`. Le code est copié sur votre ordinateur.
3. Ouvrez ce dossier avec Claude Code. Il lit automatiquement `CLAUDE.md` (règles : ne pas toucher au design, sources coraniques fiables…).
4. Demandez ce que vous voulez en français (« ajoute la sourate Al-Kawthar », « ajoute des enregistrements audio »…). Claude Code peut lancer l'app en local (`npm install` puis `npm run dev`, nécessite Node.js : https://nodejs.org, version LTS).
5. Dans GitHub Desktop : **Commit** puis **Push origin**. Vercel publie automatiquement la nouvelle version en 1 à 2 minutes.

Pour travailler en local avec Supabase : copiez `.env.example` en `.env.local` et remplissez les deux valeurs. Sans ce fichier, l'app tourne en mode local (sans comptes).

## Étape 7 — Plus tard : App Store et Google Play
La PWA suffit pour démarrer. Pour être présente sur les stores, l'app sera emballée avec **Capacitor** (même code, aucune réécriture) :
- **Google Play** : compte développeur 25 $ (paiement unique). Faisable depuis Windows ou Mac avec Android Studio.
- **App Store** : Apple Developer Program 99 $/an, et un **Mac** avec Xcode (ou un service de compilation en ligne comme Codemagic, offre gratuite limitée).
- À prévoir : politique de confidentialité, captures d'écran, icône carrée 1024 px (fournie dans `resources/store-icon-1024-carre.png`), et pour Apple, des fonctionnalités natives en plus de la version web (par exemple notifications de rappel) pour faciliter la validation.
Demandez à Claude Code : « Prépare Iqra pour Capacitor iOS et Android » — il suivra `CLAUDE.md`.

---

## Questions fréquentes
**L'app affiche « Mode local » dans le Profil.** Les variables Supabase ne sont pas renseignées dans Vercel, ou l'app n'a pas été redéployée après leur ajout (Vercel → *Deployments* → ⋯ → *Redeploy*).

**Le lien de confirmation ouvre une page d'erreur.** Vérifiez *Site URL* et *Redirect URLs* (étape 4).

**Pas de son sur iPhone.** Vérifiez que le bouton silencieux est désactivé. Pour la voix de synthèse, une voix arabe doit être installée : Réglages → Accessibilité → Contenu énoncé → Voix → Arabe.

**Sources** : texte coranique selon la lecture Hafs (Tanzil), traduction de Muhammad Hamidullah, récitation de Mishary Rashid Alafasy via EveryAyah.com.

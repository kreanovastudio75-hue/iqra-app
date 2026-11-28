# CLAUDE.md — consignes pour Claude Code

Projet : **Iqra**, application PWA d'apprentissage de l'arabe pour adultes francophones.
Stack : Vite + React 18 + TypeScript, Supabase (auth + données), hébergement Vercel, PWA via `vite-plugin-pwa`.

## Règle n°1 : ne pas modifier le design
Le rendu doit rester identique à la maquette `design-reference/Iqra.dc.html` (ouvrable dans un navigateur).
- Ne change ni couleurs, ni typographies, ni espacements, ni textes sans demande explicite.
- Les jetons de couleur sont dans `src/styles.css` (`--em`, `--hero`, `--gold`, `--bg`, …, clair et sombre).
- Les styles sont en ligne (`style={{…}}`), volontairement : c'est la traduction exacte de la maquette.
- Polices : Inter (français), Noto Naskh Arabic (arabe), Amiri Quran (Coran).

## Architecture
- `src/App.tsx` — composant racine (classe React). Contient l'état, la logique (quiz, révisions espacées, atelier d'écriture sur canvas, audio, badges, synchronisation) et `renderVals()` qui calcule toutes les valeurs affichées. `render()` passe ces valeurs aux écrans via la prop `v`.
- `src/screens/*.tsx` — un fichier par écran (Home, Learn, Level, Letters, LetterCard, Quiz, Result, Write, Review, Profile, Reader, Auth). Ils ne contiennent que de l'affichage.
- `src/components/*.tsx` — barre de navigation, écran d'ouverture, toast, dialogues, carte compte.
- `src/lib/engine.ts` — contenus pédagogiques (28 lettres, mots, phrases, vocabulaire coranique, sourates, douas, Tajwid), générateurs d'exercices, niveaux, badges, rangs.
- `src/lib/cloud.ts` — client Supabase : auth e-mail/mot de passe, `progress` (jsonb), `exercise_results`.
- `supabase/schema.sql` — tables + politiques RLS.

`App.tsx` et `engine.ts` sont marqués `// @ts-nocheck` car portés tels quels depuis la maquette. Typage progressif bienvenu, sans changer le comportement.

## Données
- Progression : `localStorage` (`monarabe.v1`) d'abord, puis copie dans `progress.data` si connectée. À la connexion, la version la plus récente (`updatedAt`) l'emporte.
- Résultats : une ligne `exercise_results` par quiz terminé et par tracé vérifié.
- Les contenus des exercices sont dans le code (`engine.ts`). Les déplacer en base est une évolution possible (tables `lessons`, `items`).

## Exactitude des contenus
- Ne jamais inventer de versets, de traductions ou de règles de Tajwid. Texte coranique : lecture Hafs (Tanzil). Traduction : Hamidullah. Audio : Mishary Alafasy via everyayah.com.
- Ne pas simuler une fonctionnalité non implémentée (reconnaissance d'écriture, notifications…).

## Commandes
- `npm install` · `npm run dev` · `npm run build` · `npm run typecheck`

## Pistes d'évolution (non faites)
1. Enregistrements audio natifs pour lettres/mots/phrases (remplacer la synthèse vocale `say()`).
2. Rappels quotidiens : Web Push (PWA, iOS 16.4+ une fois installée) ou notifications locales via Capacitor.
3. Ordre et sens des traits par lettre (données de tracé) pour l'atelier d'écriture.
4. Autres sourates courtes ; douas du matin/soir complètes avec sources.
5. Paiement (Stripe sur le web, achats intégrés sur les stores).
6. Emballage natif App Store / Google Play avec Capacitor.

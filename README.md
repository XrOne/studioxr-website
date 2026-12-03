# Studio XR·ONE — Site marketing

Site Next.js 15 + Sanity Studio embedded pour Studio XR·ONE (pionnier du tournage hybride et production augmentée par IA depuis 2014, CréaCannes).

## Stack

- **Next.js 15** (App Router) + TypeScript strict
- **Tailwind CSS v4** (config CSS-first dans `globals.css`)
- **Sanity v3** embedded (Studio sur `/studio` dans le même Next.js)
- **next-sanity** pour fetch + draft mode
- Animations CSS natives (pas de framer-motion)

## Installation rapide

```bash
npm install
cp .env.example .env.local
# (optionnel) remplir NEXT_PUBLIC_SANITY_PROJECT_ID
npm run dev
```

Le site fonctionne **sans Sanity configuré** grâce aux fallbacks (`src/lib/content-fallback.ts`).

Voir `SETUP-USER.md` pour le guide non-tech.

## Structure

```
src/
  app/
    layout.tsx              — Root layout (fonts, metadata)
    page.tsx                — Home
    manifeste/page.tsx      — Page manifeste
    studio/[[...tool]]/     — Sanity Studio embedded
    api/draft-mode/enable/  — Endpoint preview
    globals.css             — Tailwind v4 + design tokens
  components/                — Composants UI (Header, Hero, etc.)
  sanity/
    lib/                     — client, image, queries, fetch
    schemaTypes/             — schémas Sanity (capacity, caseStudy, settings...)
    structure.ts             — structure du Studio
  lib/
    content-fallback.ts      — données de secours
public/
  case-studies/              — assets versionnés (alternative à Sanity)
```

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | Dev server sur `localhost:3000` (site + `/studio`) |
| `npm run build` | Build prod |
| `npm run start` | Serveur prod |
| `npm run typecheck` | Vérif TypeScript |

## Ajouter du contenu via /studio

1. Démarrer `npm run dev`
2. Ouvrir `http://localhost:3000/studio`
3. Se connecter avec son compte Sanity (créé sur sanity.io/manage)
4. Créer des entrées : **Capacités**, **Études de cas**, **Partenaires**, **Réglages**
5. Le site se met à jour automatiquement (revalidation 60s)

## Variables d'environnement

Cf. `.env.example` :
- `NEXT_PUBLIC_SANITY_PROJECT_ID` — projectId Sanity (public, OK côté client)
- `NEXT_PUBLIC_SANITY_DATASET` — `production` par défaut
- `SANITY_API_TOKEN` — token serveur, **jamais exposé côté client**
- `NEXT_PUBLIC_SITE_URL` — URL canonique pour metadata

## Déploiement

Vercel (recommandé) : connecter le repo, ajouter les vars d'env, déployer.

## Crédits

Direction artistique inspirée de Grandmur et Narrative Coders.
Typo : Anton (display) + Inter (body) + JetBrains Mono (méta).
Palette océan : lagon, anse, abysse, sable, corail.

## Tunnel de brief (`/brief`)

- Section **Process 6 étapes** sur la home (`src/components/Process.tsx`, ancre `/#process`).
- Page **`/brief`** : formulaire minimal (type, diffusion, délai, budget, idée, contact) → `POST /api/brief`.
- Schéma + validation partagés client/serveur : `src/lib/brief.ts`. Envoi serveur : `src/lib/brief-delivery.ts`.
- Canaux (variables **serveur**, jamais `NEXT_PUBLIC_`) : `RESEND_API_KEY` + `BRIEF_TO_EMAIL` (+ `BRIEF_FROM_EMAIL`) et/ou `BRIEF_WEBHOOK_URL`. Retries ×2 sur 5xx/réseau.
- `BRIEF_DRY_RUN=1` : n'envoie rien, logge seulement (auto en dev si aucun canal). En prod sans canal : erreur 502 + repli e-mail affiché, jamais de lead perdu en silence.
- Anti-spam : honeypot + 5 envois / 10 min / IP.
- Prise de RDV : champ `calendlyUrl` des Réglages Sanity, sinon `NEXT_PUBLIC_BOOKING_URL`, sinon lien e-mail.

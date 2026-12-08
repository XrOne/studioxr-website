# SETUP — Mise en ligne de Jenial sur `studio.jenial.fr`

Guide pas à pas pour passer du scaffold local à un site en production sur le domaine **studio.jenial.fr**.

Durée estimée : **20 à 30 minutes** (hors propagation DNS).

---

## Étape 1 — Prérequis locaux

Vérifier que les outils suivants sont installés :

```bash
node -v   # >= 20.x
npm -v    # >= 10.x
git --version
```

Installer les dépendances et tester localement :

```bash
cd jenial-site
npm install
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000) et vérifier que la page d'accueil s'affiche correctement.

---

## Étape 2 — Initialiser le dépôt Git

Depuis le dossier `jenial-site/` :

```bash
git init
git add .
git commit -m "chore: initial scaffold Jenial"
git branch -M main
```

---

## Étape 3 — Créer un repository GitHub

1. Aller sur [https://github.com/new](https://github.com/new)
2. Nom du repo : `jenial-site` (ou `studioxr-one`)
3. **Privé** recommandé pour commencer
4. **Ne pas** cocher "Add a README" (le projet en a déjà un)
5. Cliquer "Create repository"

Lier le remote et pousser :

```bash
git remote add origin git@github.com:<ton-org>/jenial-site.git
git push -u origin main
```

---

## Étape 4 — Connecter Vercel au repo

1. Aller sur [https://vercel.com/new](https://vercel.com/new)
2. **Import Git Repository** → sélectionner `jenial-site`
3. Framework Preset : **Next.js** (auto-détecté)
4. Root Directory : `./` (par défaut)
5. Build Command : `next build` (par défaut)
6. Output Directory : laisser vide (Next.js gère)
7. Cliquer **Deploy**

Premier déploiement → URL temporaire `jenial-site-xxx.vercel.app`. Vérifier que le site s'affiche.

---

## Étape 5 — Configurer les variables d'environnement

Dans le dashboard Vercel → projet `jenial-site` → **Settings → Environment Variables** :

| Nom                | Valeur                       | Environnements        |
| ------------------ | ---------------------------- | --------------------- |
| `RESEND_API_KEY`   | `re_xxx...` (depuis Resend)  | Production, Preview   |
| `CONTACT_TO_EMAIL` | `contact@jenial.fr`          | Production, Preview   |
| `NEXT_PUBLIC_SITE_URL` | `https://studio.jenial.fr` | Production uniquement |

> `NEXT_PUBLIC_SITE_URL` fixe les canonicals, le sitemap et les images de partage. Sans `/` final. Ne pas la définir en Preview : les previews ne doivent pas se déclarer canoniques.

Redéployer pour appliquer les variables (Deployments → ··· → **Redeploy**).

---

## Étape 6 — Ajouter le domaine `studio.jenial.fr`

Dans Vercel → projet `jenial-site` → **Settings → Domains** :

1. Saisir `studio.jenial.fr` → **Add** → environnement **Production**
2. Vercel affiche l'enregistrement DNS attendu (un `CNAME`). Noter la valeur exacte affichée.

---

## Étape 7 — Configurer le DNS chez le registrar de `jenial.fr`

Dans la zone DNS de `jenial.fr` (OVH, Gandi, etc.), ajouter **un seul** enregistrement :

| Type    | Nom (sous-domaine) | Valeur                                   | TTL  |
| ------- | ------------------ | ---------------------------------------- | ---- |
| `CNAME` | `studio`           | valeur affichée par Vercel (ex. `cname.vercel-dns.com.`) | 3600 |

- **`jenial.fr` héberge déjà un autre site** : ne modifier, ne supprimer et ne rediriger **aucun** enregistrement existant (`@`, `www`, `MX`, `TXT`…). Seul le sous-domaine `studio` est ajouté. Ne pas ajouter `jenial.fr` lui-même dans Vercel.
- Supprimer un éventuel `A` ou `CNAME` existant sur `studio` avant d'ajouter le nouveau.
- Si le registrar ajoute automatiquement le domaine, saisir `studio` et non `studio.jenial.fr`.

**Propagation DNS** : 5 min à quelques heures. Vérifier avec `dig studio.jenial.fr CNAME` ou [https://dnschecker.org](https://dnschecker.org). Le domaine passe en **Valid Configuration** dans Vercel, qui émet seul le certificat HTTPS.

Ajouter enfin `https://studio.jenial.fr` dans Sanity → [sanity.io/manage](https://sanity.io/manage) → **API → CORS Origins** (avec *Allow credentials*) pour que `/studio` fonctionne en prod.

Le site est en ligne sur **https://studio.jenial.fr**.

---

## Aller plus loin

- **Analytics** : activer Vercel Analytics dans Settings → Analytics
- **Speed Insights** : activer Speed Insights pour mesurer le LCP/INP réel
- **Branche `preview`** : chaque PR génère une URL de preview automatique
- **Ancien domaine** : si `studioxr.one` pointe encore vers le projet, le rediriger en 308 vers `studio.jenial.fr` (Settings → Domains → Edit → Redirect to)
- **Resend** : créer un compte sur [resend.com](https://resend.com), vérifier le domaine `jenial.fr` (DKIM/SPF), récupérer la clé API

---

## Troubleshooting

| Problème                                | Solution                                                                |
| --------------------------------------- | ----------------------------------------------------------------------- |
| Build fail Vercel : `Module not found`  | Vérifier `tsconfig.json` paths + relancer `npm install` localement      |
| Domaine "Invalid Configuration"         | Attendre la propagation DNS + cliquer "Refresh" dans Vercel             |
| 404 sur `/`                             | Vérifier que `src/app/page.tsx` existe et exporte un composant default  |
| Polices Inter/Fraunces ne se chargent pas | `next/font/google` nécessite un accès réseau au build → Vercel OK      |

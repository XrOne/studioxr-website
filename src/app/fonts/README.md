# Polices du site

Hébergées dans le dépôt et chargées par `next/font/local` (voir `src/app/layout.tsx`).
Le build ne télécharge rien : il ne dépend plus de Google Fonts, qui faisait échouer
des builds Vercel par intermittence (`An error occurred in next/font`).

| Fichier | Police | Graisses déclarées | Sous-ensemble |
| --- | --- | --- | --- |
| `anton-latin-400.woff2` | Anton | 400 | latin |
| `inter-latin-var.woff2` | Inter (variable) | 300, 400, 500, 600, 700 | latin |
| `jetbrains-mono-latin-var.woff2` | JetBrains Mono (variable) | 400, 500 | latin |

Les fichiers sont ceux que servait Google Fonts au site (sous-ensemble latin, le
seul préchargé), copiés tels quels le 2026-12-12. Le latin couvre tout le français
(accents, œ, guillemets, €). Les autres alphabets (cyrillique, grec, vietnamien,
latin étendu) s'affichent dans la police de secours.

Licence : SIL Open Font License 1.1 pour les trois polices (`OFL-*.txt`).

Changer de police ou de graisse : ajouter le fichier `.woff2` ici, puis une entrée
`{ path, weight, style }` dans l'appel `localFont` correspondant de `layout.tsx`
(valeurs écrites en toutes lettres, `next/font` refuse les expressions).

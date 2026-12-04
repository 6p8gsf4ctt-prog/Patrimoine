# Correctif du flux boursier GitHub — V5.5.2

## Cause du problème

Le fichier `assets/market-prices.json` livré avec l’application est un fichier
d’attente. L’ancien workflow pouvait le modifier et le pousser dans le dépôt,
mais un commit réalisé avec le jeton automatique de GitHub ne déclenche pas
nécessairement une nouvelle publication GitHub Pages. L’application continuait
alors à recevoir le fichier d’attente.

## Configuration unique sur GitHub

Après avoir remplacé les fichiers du dépôt par ceux de cette version :

1. ouvrez le dépôt sur GitHub ;
2. ouvrez **Settings**, puis **Pages** ;
3. dans **Build and deployment**, choisissez **GitHub Actions** comme source ;
4. ouvrez **Settings > Actions > General** ;
5. dans **Workflow permissions**, choisissez **Read and write permissions** et
   enregistrez ;
6. ouvrez l’onglet **Actions** ;
7. choisissez **Actualiser les cours boursiers et publier Patrimoine** ;
8. utilisez **Run workflow**, puis confirmez avec le bouton vert.

Le workflow récupère EWLD et SXR8, génère le JSON, conserve les dernières valeurs
valides en cas d’erreur ponctuelle, puis déploie explicitement toute l’application
sur GitHub Pages. Il s’exécute ensuite automatiquement deux fois par heure du
lundi au vendredi.

## Vérification

Attendez la coche verte du workflow, puis ouvrez dans le navigateur :

`https://VOTRE-COMPTE.github.io/VOTRE-DEPOT/assets/market-prices.json`

Le résultat doit contenir une date dans `generatedAt`, `pending` doit valoir
`false` et `quotes` doit contenir `EWLD.PA` et `SXR8.DE`. Fermez ensuite
complètement l’application Patrimoine, rouvrez-la et touchez **Actualiser les
cours**.

## Améliorations techniques

- déploiement GitHub Pages explicite avec `deploy-pages` ;
- permissions `pages: write` et `id-token: write` ;
- trois tentatives Yahoo Finance par symbole ;
- passage à `yfinance 1.8.0` ;
- ancien cours conservé si Yahoo Finance échoue temporairement ;
- message de diagnostic précis dans Réglages.

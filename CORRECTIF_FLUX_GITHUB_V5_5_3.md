# Correctif du flux boursier GitHub — V5.5.3

## Régression identifiée

Le flux fonctionnait en V5.4 parce que `assets/market-prices.json` avait déjà été
alimenté par GitHub Actions. Les archives suivantes ont réinstallé à tort le
fichier initial vide (`pending: true`) à la place du fichier alimenté.

La V5.5.3 rétablit le workflow utilisé par la V5.4 et fournit un fichier initial
valide contenant EWLD et SXR8. Aucun changement de source GitHub Pages n’est
nécessaire.

## Installation du correctif

1. Remplacez les fichiers de l’application par ceux de la V5.5.3, y compris le
   dossier caché `.github`.
2. Ouvrez l’onglet **Actions** du dépôt GitHub.
3. Choisissez **Actualiser les cours boursiers**.
4. Utilisez **Run workflow**, puis confirmez avec le bouton vert.
5. Attendez la coche verte.
6. Fermez complètement Patrimoine, rouvrez-le et touchez **Actualiser les cours**.

Il n’est pas nécessaire de modifier **Settings > Pages** si la V5.4 fonctionnait
déjà avec la configuration actuelle.

## Vérification

Ouvrez :

`https://VOTRE-COMPTE.github.io/VOTRE-DEPOT/assets/market-prices.json`

Le fichier doit contenir `"pending": false`, ainsi que les entrées `EWLD.PA` et
`SXR8.DE`. Les prochains passages automatiques du workflow remplaceront les
valeurs initiales par les dernières clôtures Yahoo Finance.

## Précaution pour les prochaines versions

Lorsqu’un flux boursier déjà alimenté existe dans le dépôt, ne le remplacez pas
par un fichier portant `"pending": true`. Le flux généré contient les dernières
valeurs de secours utiles lorsque Yahoo Finance est temporairement indisponible.

# Mise à jour Patrimoine V5.5 — Épargne

## Nouveautés

La répartition du patrimoine et des apports comporte désormais trois catégories :

- Crypto ;
- Bourse ;
- Épargne.

Deux positions d’épargne sont créées automatiquement lors du premier lancement
de cette version :

- **LEP — Livret d’épargne populaire** ;
- **MONABANQ**.

Leur solde initial est de 0 €. Elles sont rattachées à la plateforme Monabanq et
leur valorisation est ajoutée au patrimoine total.

## Enregistrer un apport d’épargne

1. Ouvrez l’onglet **Apports**.
2. Touchez **Ajouter**, puis **Ajouter un apport ou retrait**.
3. Choisissez **Épargne**.
4. Sélectionnez le LEP ou MONABANQ.
5. Saisissez un montant positif et validez.

Le montant est ajouté à l’historique des apports et le solde de la position est
crédité automatiquement.

## Enregistrer un retrait

Suivez le même parcours et saisissez un montant négatif, par exemple `-250`.
Le retrait apparaît dans l’historique et le solde est débité automatiquement.
L’application refuse une opération qui rendrait le solde négatif.

## Corriger une opération

Dans **Apports → Apports enregistrés**, utilisez **Modifier** ou **Supprimer**.
La position d’épargne correspondante est recalculée automatiquement. Il n’est
donc pas nécessaire de modifier son solde séparément.

## Mise à jour de l’application

Remplacez les fichiers de la version précédente par ceux de ce dossier en
conservant l’arborescence, puis rechargez l’application. Le cache PWA passe à la
version `patrimoine-v5.5.3`. Les données IndexedDB et les sauvegardes antérieures
restent compatibles.

Après publication, si l’ancienne interface reste affichée, fermez complètement
l’application, rouvrez-la et rechargez une fois la page. Aucun effacement de
données n’est nécessaire.

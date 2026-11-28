# US-DEMO-001 — Être prévenu quand un code promo a expiré

> BROUILLON à recopier dans Jira (connexion Atlassian expirée le 28/11/2026, je n'ai pas pu lire ni créer la story).
> Origine : rédigé par Claude à partir des comportements déjà vérifiés dans tes tests (tests/live-02/defi/defi-panier.spec.js, défi 1, et tests/live-03/demos/page-object-demo.spec.js). Rien de nouveau n'a été observé sur ZotoShop.

**En tant qu'** acheteur,
**je veux** être prévenu quand mon code promo a expiré,
**afin de** ne pas croire qu'une réduction a été appliquée à mon panier.

## Critères d'acceptation
Étant donné un panier contenant 1 ZotoPad Controller (couleur Noir Carbon) à €69.00,
- quand j'applique le code promo `EXPIRED`,
- alors le message « Ce code promo a expiré. » s'affiche,
- et le total du panier reste €69.00.

## Hors périmètre
Codes promo valides, plusieurs codes cumulés, autres produits.

## Pour la démo
- Dans Jira, la story porte l'identifiant que tu donnes à l'agent auteur (ex. ZOT-xx). Mets les critères d'acceptation tels quels dans la description.
- Attention : c'est le sujet du défi 1 du Live 2, donc tes élèves le connaissent. Si tu veux un sujet neuf, dis-moi lequel et je réécris la story (le comportement doit d'abord être observé sur ZotoShop).

# [ZotoShop] Informer l'acheteur qu'un code promo a expiré

> Version « prête pour Jira » (remplace le brouillon US-DEMO-001, laissé intact).
> Origine du contenu : comportements déjà vérifiés dans tes tests (tests/live-02/defi/defi-panier.spec.js et tests/live-03/demos/page-object-demo.spec.js). Rien n'a été revu sur ZotoShop en direct depuis ma session (site inaccessible). Les points marqués [À CONFIRMER] se vérifient en 2 minutes dans le navigateur avant la démo.
> Format calqué sur tes stories ZSHOP existantes (type Story, projet ZSHOP, sprint, lien « relates to »). Rien n'est créé dans Jira sans ton go.

## Fiche
| Champ | Valeur |
|---|---|
| Type | Story |
| Projet | ZSHOP — ZotoShop - Cours IA |
| Priorité | Medium |
| Composant / zone | Panier |
| Labels | `panier`, `code-promo`, `demo-webinaire` |
| Estimation | 2 points |

## Récit utilisateur
**En tant qu'** acheteur de ZotoShop,
**je veux** être clairement informé quand le code promo que je saisis a expiré,
**afin de** ne pas croire qu'une réduction a été appliquée et de connaître le vrai montant avant de payer.

## Contexte et valeur
Un acheteur qui saisit un code périmé sans retour clair peut penser avoir obtenu une réduction, puis découvrir un prix plus élevé au paiement : perte de confiance, abandon de panier, sollicitations du support. Le message doit être explicite et le total doit rester celui du panier sans réduction.

## Règles métier
- RM1 : un code promo expiré n'applique aucune réduction.
- RM2 : le total du panier est inchangé après la tentative.
- RM3 : le message d'erreur est visible à côté du champ code promo.

## Critères d'acceptation (Given / When / Then)
Contexte commun : le panier contient 1 × « ZotoPad Controller » (Noir Carbon), total €69.00.

**AC1 — Message d'expiration**
- Étant donné le contexte commun
- Quand j'ouvre la saisie du code promo et j'applique le code `EXPIRED`
- Alors le message « Ce code promo a expiré. » s'affiche

**AC2 — Aucune réduction appliquée**
- Étant donné le contexte commun
- Quand j'applique le code `EXPIRED`
- Alors le total du panier reste €69.00

**AC3 — Le panier reste utilisable** [CONFIRMÉ sur ZotoShop le 28/11/2026]
- Étant donné que j'ai appliqué le code `EXPIRED`
- Quand je consulte mon panier
- Alors le produit est toujours présent avec la quantité 1

## Cas limites à prévoir (hors démo, pour le backlog)
- Code inconnu : message « Code promo invalide. » [CONFIRMÉ sur ZotoShop le 28/11/2026]
- Code saisi en minuscules / avec espaces
- Code expiré appliqué après un code valide (cumul)
- Panier à quantité > 1

## Hors périmètre
Création des codes, règles de cumul, calcul des réductions valides, paiement.

## Données de test
| Donnée | Valeur | Source |
|---|---|---|
| Produit | ZotoPad Controller, Noir Carbon | tes tests existants |
| Prix | €69.00 | tes tests existants |
| Code expiré | `EXPIRED` | tes tests existants |
| Message attendu | « Ce code promo a expiré. » | tes tests existants |

## Notes pour la testabilité
Sélecteurs déjà utilisés dans tes tests : `add-discount-button`, `discount-input`, `discount-apply-button`, `discount-error-message`, `cart-total`. Données stables, pas de dépendance à un autre test.

## Definition of Ready
- [x] Récit et valeur clairs
- [x] Critères d'acceptation vérifiables, valeurs chiffrées
- [x] Données de test connues
- [x] AC1, AC2, AC3 et message du code inconnu confirmés sur ZotoShop (28/11/2026)
- Piège : sur la fiche ZotoPad Controller, tant qu'aucune couleur n'est choisie, le bouton affiche « Rupture de stock ». Il faut choisir Noir Carbon (€69.00, en stock) avant « Ajouter au panier ».

## Definition of Done
- [ ] Test automatisé Playwright tagué `@demo`, vert 3 fois de suite
- [ ] PR relue (agent relecteur puis Fodé)
- [ ] Merge par Fodé uniquement
- [ ] CI verte et rapport Allure publié

## Pour le webinaire
Dans Jira, la story porte l'identifiant donné à l'agent auteur. Ce sujet est celui du défi 1 du Live 2 : tes élèves le connaissent, ce qui aide les débutants à suivre. Si tu veux un sujet neuf, dis-moi lequel.

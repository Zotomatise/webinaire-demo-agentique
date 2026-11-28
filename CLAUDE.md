# Démo webinaire — règles du projet

Ce projet sert à une démo : une user story entre, une PR sort, un second agent la relit,
LE FORMATEUR merge, la CI lance le test @demo et produit le rapport Allure.

## Règles non négociables
- Personne d'autre que le formateur ne merge sur `main`. Aucun agent ne lance `gh pr merge`, ne pousse sur `main`, ni ne force un push.
- Un seul test par user story, dans `tests/`, en JavaScript (CommonJS : `require`), tagué `@demo`.
- Application testée : ZotoShop (https://zotoshop.zotomatise.com/fr). On ne devine jamais un texte, un prix ou un comportement : on l'observe.
- Les sélecteurs viennent de `pages/` quand ils existent ; sinon `getByTestId` ou `getByRole`. Pas de XPath, pas de classe CSS générée.
- Interdits dans un test : `waitForTimeout`, `.only`, `.skip`, `.fixme`, dépendance à un autre test, panier supposé non vide.
- Méthode du formateur, ATAP : Analyser (à la main / avec le navigateur), Traduire (phrase « quand…, alors… » en commentaire), Automatiser, Prouver (une preuve par étape importante).
- Commentaires et messages en français.

## Qui fait quoi
- `auteur-test` : lit la user story, planifie, observe l'app, écrit le test, le fait passer au vert, ouvre la PR.
- `relecteur-pr` : lit la PR, rend un verdict argumenté en commentaire de PR. Il ne modifie rien et ne merge pas.
- Le formateur : relit à son tour avec `secours/checklist-relecture.md`, puis merge lui-même.

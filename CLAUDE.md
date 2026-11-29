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
La chaîne de la démo se lance avec `/demo-us <ID Jira>` (`.claude/commands/demo-us.md`). Cinq agents, dans cet ordre :
1. `playwright-test-planner` : lit la story (Jira, sinon `us/<ID>-*.md`), observe ZotoShop, écrit le plan `specs/<ID>-<slug>.md`. **Pause : le formateur valide le plan.**
2. `playwright-test-generator` : écrit UN test `tests/<ID>-<slug>.spec.js` à partir du plan validé.
3. `playwright-test-healer` : seulement si le test est rouge. Il ne répare que les locators, jamais une assertion, et n'écrit jamais `test.fixme` : s'il est bloqué, il rend la main au formateur. Son compte rendu est transmis au livreur.
4. `livreur-pr` : 3 exécutions, branche `test/<id>-<slug>`, PR avec la section « Modifications du healer ». Il ne merge pas.
5. `relecteur-pr` : lit la PR, rend un verdict argumenté en commentaire de PR (préfixe « 🤖 Agent relecteur », label `relu-par-agent`). Il ne modifie rien et ne merge pas.

Puis le formateur relit à son tour avec `secours/checklist-relecture.md`, et merge lui-même.

- Plan B : `auteur-test` fait seul le travail des agents 1 à 4 (story, observation, test, PR).
- Si la CI est rouge : `triage-ci` lit le run, cite la ligne de log, classe la cause et propose une correction en commentaire de PR. Il ne corrige rien.

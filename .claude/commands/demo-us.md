---
description: Chaîne de la démo, de la user story Jira à la PR relue. Usage : /demo-us <ID Jira>
argument-hint: <ID Jira, ex. ZSHOP-51>
---

Tu orchestres la chaîne de la démo pour la user story **$ARGUMENTS**. Suis CLAUDE.md.
Tu lances chaque agent avec l'outil Agent, dans cet ordre, un à la fois. Tu n'écris aucun fichier toi-même. Tu ne merges jamais et tu ne pousses jamais sur `main`.

Avant chaque agent, affiche sur une ligne seule : `Agent n/5 : nom`. Après chaque agent, résume son résultat en deux lignes au plus.

Si `$ARGUMENTS` est vide, demande l'identifiant et arrête-toi.

**Agent 1/5 : playwright-test-planner**
Donne-lui l'identifiant `$ARGUMENTS`. Il écrit `specs/<ID>-<slug>.md`.
Puis **ARRÊTE-TOI** : affiche le chemin du plan et son scénario, et demande au formateur « Plan validé ? ». Ne lance rien d'autre tant qu'il n'a pas répondu oui. S'il demande des changements, relance le planner avec ses remarques, puis redemande.

**Agent 2/5 : playwright-test-generator**
Donne-lui le chemin du plan validé. Il écrit `tests/<ID>-<slug>.spec.js`.
Lance ensuite ce test une fois : `npx playwright test tests/<ID>-<slug>.spec.js`.

**Agent 3/5 : playwright-test-healer**
Seulement si ce test est rouge. Sinon, affiche `Agent 3/5 : playwright-test-healer · sauté, le test est vert` et passe à la suite.
S'il répond `BLOQUÉ, DÉCISION DU FORMATEUR`, ou s'il propose un `test.fixme` : arrête la chaîne, montre son compte rendu et attends la décision du formateur.
S'il répond `RÉPARÉ`, garde son compte rendu complet (fichier, ligne, avant / après) pour le livreur.

**Agent 4/5 : livreur-pr**
Donne-lui le chemin du test et du plan, et le compte rendu complet du healer, recopié tel quel. Si le healer a été sauté, écris-lui « healer non intervenu ». Il fait les 3 exécutions, la branche, le commit, le push et la PR. S'il s'arrête sur une exécution rouge, arrête la chaîne.

**Agent 5/5 : relecteur-pr**
Donne-lui le numéro de la PR ouverte par livreur-pr.

Pour finir, affiche : le lien de la PR, le verdict du relecteur, et la phrase « La PR attend ta relecture. Le merge, c'est toi. »

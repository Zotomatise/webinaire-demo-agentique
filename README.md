# Démo webinaire — de la user story au rapport Allure

Chaîne : **US (Jira) → agent auteur → PR → agent relecteur → toi (tampon final) → merge → CI → rapport Allure.**

Version multi-agents (non testée) : `/demo-us <ID Jira>` enchaîne **planner → (ta validation du plan) → generator → healer si rouge → livreur-pr → relecteur-pr**. L'agent unique `auteur-test` reste le plan B.

Dossier créé le 28/11/2026 dans `dev/demoLive/tests/webinaire-demo/`. Il est conçu pour devenir la RACINE d'un dépôt GitHub dédié (pas ton dépôt d'élèves).

## Ce qui est dans le dossier, et d'où ça vient
| Fichier | Rôle | Origine |
|---|---|---|
| `package.json`, `package-lock.json` | Playwright + Allure | écrit par Claude ; versions lues sur npm le 28/11 (allure-playwright 3.15.0 exige Playwright ≥ 1.62) |
| `playwright.config.js` | 1 navigateur, rapport Allure, tag `@demo` | écrit par Claude, repris de la config de demoLive |
| `pages/ProductPage.js`, `pages/CartPage.js` | Page Objects | copiés à l'identique depuis `demoLive/pages/` |
| `.claude/agents/auteur-test.md` | agent auteur | écrit par Claude, méthode ATAP de ton cours |
| `.claude/agents/relecteur-pr.md` | agent relecteur | écrit par Claude |
| `.claude/agents/triage-ci.md` | agent de triage CI : diagnostique un run rouge | écrit par Claude, non testé |
| `.claude/agents/playwright-test-planner.md`, `playwright-test-generator.md`, `playwright-test-healer.md` | agents 1, 2 et 3 de `/demo-us` : plan de la story, test, réparation des locators | générés par `npx playwright init-agents --loop=claude` (Playwright 1.65.1), adaptés par Claude, non testés |
| `.claude/agents/livreur-pr.md` | agent 4 de `/demo-us` : 3 exécutions, branche, PR | écrit par Claude, non testé |
| `.claude/commands/demo-us.md` | commande `/demo-us <ID Jira>` : enchaîne les 5 agents, pause pour valider le plan | écrit par Claude, non testé |
| `tests/seed.spec.js`, `specs/` | point de départ des agents Playwright (navigateur neuf, `/fr`) et dossier des plans | générés par `init-agents`, seed réécrit en CommonJS |
| `.mcp.json` | serveurs MCP : `playwright` (navigateur, Chromium) et `playwright-test` (agents Playwright) | écrit par Claude, fusionné avec `init-agents` |
| `.claude/settings.json` | interdit le merge et le push sur `main` aux agents | écrit par Claude |
| `.github/workflows/demo.yml` | CI : test `@demo` → Allure → artefact (+ Pages en option) | écrit par Claude, NON testé sur GitHub |
| `us/US-DEMO-001.md` | user story en plan B | rédigée par Claude depuis tes tests existants |
| `secours/bon-test.spec.js` | PR « bonne » de secours | assemblée par Claude depuis tes tests existants, non exécutée |
| `secours/mauvais-test.spec.js` | PR « mauvaise » à faire refuser | écrite par Claude exprès |
| `secours/checklist-relecture.md` | ta relecture | issue de notre échange vocal du 28/11 |

## À faire une seule fois (rien n'est fait à ta place)
1. Créer un dépôt GitHub vide, y mettre le CONTENU de ce dossier (pas le dossier lui-même), pousser `main`.
2. Dans le dossier : `npm ci` puis `npx playwright install chromium`.
3. `gh auth login` (les agents utilisent `gh`).
4. Lancer Claude Code DEPUIS ce dossier. Accepte les deux serveurs MCP de `.mcp.json` (`playwright` et `playwright-test`).
5. Connecter Jira à Claude Code : `/mcp`, ou la commande donnée par Atlassian. Leur adresse a changé plusieurs fois (v1, v2) : prends celle de leur page « Get started » le jour J.
6. Optionnel, rapport en page web : activer GitHub Pages (source « GitHub Actions») et créer la variable de dépôt `PUBLISH_PAGES` = `true`. Selon ton offre GitHub, Pages sur dépôt privé peut être indisponible : l'artefact `allure-report` suffit alors.
7. Copier `secours/bon-test.spec.js` dans `tests/`, lancer `npm run test:demo`, vérifier que c'est VERT chez toi. Puis le retirer de `tests/`.

## Déroulé de la démo (écran à chaque étape)
1. **Jira** : la story, son identifiant. Écran : le tableau Jira.
2. **Projet** : « j'ai juste donné l'identifiant ». Écran : Claude Code lancé dans ce dossier, la commande `auteur-test <ID>`.
3. **Agent auteur** : lit, planifie, explore ZotoShop, écrit le test, passe au vert. Écran : le terminal, le navigateur Playwright.
4. **PR** : lien de la PR sur GitHub. Écran : description et diff.
5. **Agent relecteur** : verdict en commentaire de PR. Écran : l'onglet de la PR.
6. **Toi** : ta checklist (`secours/checklist-relecture.md`), puis tu cliques sur « Merge ». Phrase clé : « c'est moi qui ai le tampon final ».
7. **CI puis rapport Allure** : onglet Actions, puis le rapport.
Option « effet wow n°2 » : avant l'étape 6, montre la PR mauvaise (`secours/mauvais-test.spec.js`) refusée par le relecteur.

## Plan B
Enregistrer deux prises : une chaîne complète au vert, une avec la mauvaise PR refusée. À la présentation, dis que c'est enregistré.

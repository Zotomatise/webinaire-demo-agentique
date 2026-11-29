# Prompt à coller dans Claude Code (ouvert dans ce dossier, sur ton Mac)

Pourquoi : Claude Code tourne sur ton Mac, avec tes identifiants GitHub, l'accès à ZotoShop et un vrai navigateur Playwright. La session cloud ne peut rien de tout ça. La répétition se fait donc là.

Contexte déjà prêt : dépôt privé vide https://github.com/Zotomatise/webinaire-demo-agentique ; story Jira ZSHOP-51 (code promo expiré, critères confirmés sur ZotoShop le 28/11/2026) ; piège connu : sur la fiche ZotoPad Controller, sans couleur choisie le bouton affiche « Rupture de stock », il faut d'abord choisir Noir Carbon (€69.00).

---PROMPT---
Lis CLAUDE.md, README.md et us/ZSHOP-51-code-promo-expire.md. Tu fais la répétition complète de la démo, étape par étape, et tu t'arrêtes au premier blocage en me disant précisément quoi. Règles : tu ne merges jamais, tu ne pousses jamais sur main autrement que pour le premier commit, tu ne modifies rien dans le dossier demoLive en dehors de webinaire-demo.

1. Lance ./pousser-sur-github.sh (premier commit sur main vers le dépôt privé). Vérifie avec git log et git remote -v.
2. npm ci, puis npx playwright install chromium.
3. Valide le socle : copie secours/bon-test.spec.js dans tests/ le temps du contrôle, lance npx playwright test --grep @demo. Si le test échoue, corrige-le (pense à choisir la couleur Noir Carbon avant d'ajouter au panier), explique ce qui a changé, puis retire ce fichier de tests/ pour que l'agent auteur parte d'un dossier vide.
4. Branche le connecteur Jira Atlassian dans Claude Code si ce n'est pas fait (endpoint https://mcp.atlassian.com/v2/mcp), puis lance l'agent auteur-test sur ZSHOP-51. Il lit la story dans Jira, écrit tests/<id>-<slug>.spec.js, le fait passer 3 fois, ouvre la PR.
5. Lance l'agent relecteur-pr sur cette PR. Il commente, il n'approuve pas, il ne merge pas.
6. Dans GitHub : dépôt > Settings > Pages > Source = GitHub Actions, et variable de dépôt PUBLISH_PAGES = true. Puis je merge moi-même la PR.
7. Après mon merge, vérifie que le workflow demo.yml tourne, ne lance que @demo, et que le rapport Allure est publié. Donne-moi le lien.
8. Fais-moi un compte rendu : ce qui a marché, ce qui a cassé, durée de chaque étape (pour le timing du webinaire), et les corrections à apporter aux agents ou au workflow.

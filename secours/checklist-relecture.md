# Ta relecture avant de merger (à montrer à l'écran)

Origine : les 4 premiers points viennent de notre échange vocal du 28/11 (stabilité, locators, assertions, couverture). Ils ne viennent pas de la grille en 5 questions du Live 2 : je n'ai pas cette fiche, à toi de les aligner si tu veux la même.

1. **Stable ?** Pas d'attente fixe, pas de dépendance à l'ordre d'exécution, panier vide au départ.
2. **Locators robustes ?** `getByTestId` / `getByRole` ou `pages/`, pas de CSS fragile.
3. **Assertions utiles ?** Elles vérifient le critère d'acceptation (texte exact, montant exact), avec une preuve par étape.
4. **Couvre la story, sans rien d'inventé ?**

Puis : l'agent relecteur a-t-il dit « PRÊTE POUR TA RELECTURE » ? Les 3 points qu'il t'a signalés sont-ils réglés ? Alors seulement : **tu merges**.

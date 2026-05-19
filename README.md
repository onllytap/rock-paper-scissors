# 🪨📄✂️ Pierre-Feuille-Ciseaux (Rock-Paper-Scissors)

Bienvenue sur le dépôt de mon exercice **Pierre-Feuille-Ciseaux**, réalisé dans le cadre de ma progression en JavaScript sur [Codédex](https://www.codedex.io/) ! 🎉

J'ai complété cet exercice (Exercice 17 : R-P-S) dans la section **Conditionals** et j'ai fièrement gagné mes **+20 XP** ! 🏆 

## 📝 À propos de cet exercice

Le but de ce projet était de créer un programme simulant le célèbre jeu de Pierre-Feuille-Ciseaux entre un joueur et un ordinateur, en utilisant principalement les **structures conditionnelles** en JavaScript.

Voici les règles classiques qui ont été implémentées :
- 🪨 La pierre bat les ciseaux.
- ✂️ Les ciseaux battent le papier.
- 📄 Le papier bat la pierre.

## 🧠 Ce que j'ai appris et comment je l'ai compris

À travers ce mini-projet, j'ai pu mettre en pratique et consolider ma compréhension de plusieurs concepts fondamentaux du JavaScript :

### 1. La génération de nombres aléatoires
Pour rendre le jeu dynamique, il fallait que l'ordinateur (et le joueur, dans ma version) fasse un choix au hasard. 
J'ai compris comment utiliser `Math.random()` pour obtenir une valeur décimale, puis la multiplier par 3 et utiliser `Math.floor()` pour la transformer en un nombre entier entre `0` et `2`. 
J'ai ensuite attribué un sens à ces nombres :
- `0` correspond à la Pierre.
- `1` correspond au Papier.
- `2` correspond aux Ciseaux.

### 2. Les instructions conditionnelles (`if`, `else if`, `else`)
C'est le cœur de la logique de mon programme ! J'ai bien compris comment elles dirigent le flux d'exécution :
- **Pour l'affichage :** J'ai utilisé une suite de `if` et `else if` pour vérifier la valeur générée (0, 1 ou 2) et afficher en console le mot correspondant ("Rock", "Paper" ou "Scissors"). Cela m'a permis de rendre le résultat lisible pour un humain.
- **Pour déterminer le gagnant :** C'est là que ça devient intéressant. 
  1. J'ai d'abord vérifié s'il y avait une égalité avec un `if (player === computer)`.
  2. Ensuite, j'ai combiné toutes les conditions qui font gagner le joueur dans un gros bloc `else if`. J'ai trouvé ça plus propre que de faire plein de `if` séparés.
  3. Enfin, j'ai compris que si ce n'est ni une égalité, ni une victoire du joueur... c'est forcément l'ordinateur qui a gagné ! Un simple `else` suffit donc pour clore la logique.

### 3. Les opérateurs de comparaison et logiques
Cet exercice m'a forcé à manipuler les opérateurs avec précision. 
J'ai utilisé l'opérateur de stricte égalité `===` pour être certain de bien comparer le choix exact.
J'ai aussi eu le déclic sur l'utilisation des opérateurs `&&` (ET) et `||` (OU) pour regrouper mes conditions de victoire dans le `else if` : "(Le joueur a pierre ET l'ordinateur a ciseaux) OU (Le joueur a papier ET...)". Ça rend le code beaucoup plus condensé !

## 🚀 Comment lancer mon code

Si vous souhaitez tester ma simulation de jeu sur votre machine, suivez ces étapes :

1. Assurez-vous d'avoir [Node.js](https://nodejs.org/) installé.
2. Téléchargez ou clonez ce dossier.
3. Ouvrez un terminal dans le dossier du projet.
4. Lancez l'exécution du script avec la commande :

```bash
node main.js
```

Regardez la console, et voyez qui de vous ou de l'ordinateur va l'emporter !

---
*Ce projet est une étape de mon apprentissage. N'hésitez pas à jeter un œil au code et à me donner vos retours !*

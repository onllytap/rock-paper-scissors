const pierre = 0;
const papier = 1;
const ciseaux = 2;

let player = Math.floor(Math.random() * 3);
let computer = Math.floor(Math.random() * 3);

// Player choice
if (player === pierre) {
  console.log("Player picked: Rock");
} else if (player === papier) {
  console.log("Player picked: Paper");
} else if (player === ciseaux) {
  console.log("Player picked: Scissors");
}

// Computer choice
if (computer === pierre) {
  console.log("Computer picked: Rock");
} else if (computer === papier) {
  console.log("Computer picked: Paper");
} else if (computer === ciseaux) {
  console.log("Computer picked: Scissors");
}

// Result
if (player === computer) {
  console.log("Égalité");
} else if (
  (player === pierre && computer === ciseaux) ||
  (player === papier && computer === pierre) ||
  (player === ciseaux && computer === papier)
) {
  console.log("Le joueur gagne !");
} else {
  console.log("L'ordinateur gagne !");
}
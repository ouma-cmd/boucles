const prompt = require("prompt-sync")();

let somme = 0;

while (true) {
  const input = prompt("Entrez un nombre positif (< 100), ou 0 pour terminer : ");
  const n = parseFloat(input);

  if (isNaN(n)) {
    console.log("Entrée non valide, ce n'est pas un nombre.");
    continue;
  }

  if (n === 0) {
    
    break;
  }

  if (n >= 100) {
    console.log("Nombre ignoré (>= 100) : " + n);
    continue;
  }

  if (n < 0) {
    console.log("Nombre négatif ignoré : " + n);
    continue;
  }

  somme += n;
}

console.log("Somme des valeurs valides : " + somme);

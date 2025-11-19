const prompt = require("prompt-sync")();

const nums = [];
for (let i = 1; i <= 10; i++) {
  const input = prompt("Entrez le nombre : " + i + " : ");
  const n = parseInt(input, 10);
  nums.push(n);
}

let somme = 0;
for (const n of nums) {
  if (isNaN(n)) {
    
    console.log("Valeur non valide ignorée : " + n);
    continue;
  }

  if (n < 0) {
    console.log("Nombre négatif ignoré : " + n);
    continue;
  }

  somme += n;
}

console.log("Somme des nombres valides (>= 0) : " + somme);
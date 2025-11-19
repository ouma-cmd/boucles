const prompt = require("prompt-sync")();

let n =parseInt(prompt("entrez un nomber : "));

for(let i=1; i<=10; i++){
    let multi=i*n;
    console.log(multi);
}
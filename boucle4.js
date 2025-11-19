const prompt = require("prompt-sync")();

let n =prompt("entrez un nomber : ");

let reversed=[];

let i= n.length - 1;

while(i>=0){
    reversed.push(n[i]);
    i--;
    
}
console.log(reversed.join(""));

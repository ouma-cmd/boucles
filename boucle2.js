const prompt = require("prompt-sync")();

let n =parseInt(prompt("entrez un nomber : "));

let premier=true; 
for (let i=2 ; i<n; i++){
    if(n%i===0){
        premier=false;
        break;
    }
}

if (n<=1){
    premier=false;
}

if(premier){
    console.log("premier");
}else{
    console.log("non premier");
}
const prompt=require("prompt-sync")();

let n =parseInt(prompt("entrez un nomber : "));


for (let i=2 ; i<=n; i++ ){
    if (n%i==0 ){
       let premier=true;
        
       for (let j=2; j<i; j++ ){
        if (i%j==0){
            premier=false; 
             break;
        }
       }
       if(premier){
        console.log(i)
       }
      
    }
}
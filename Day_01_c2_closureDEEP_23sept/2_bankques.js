function secureBank(){
    let amount =0;
    
    function deposit(val){
        amount+=val;
        return amount;


    }

    function withdrawl(val){
        amount-=val;
         return amount;


    }

    function getbalance(){
         return amount;
        

        

    }
     return{
        deposit ,withdrawl ,getbalance
     }


}

let account =secureBank();
console.log(account.deposit(100));
console.log(account.withdrawl(50));
console.log(account.getbalance());



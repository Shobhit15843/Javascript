function memoise(fn){
    let cache={};

    return function (n){
        if (cache[n]) return cache[n];
        
        let ans =fn(n);
          cache[n]=ans;
         return ans;

    }

}


function fact(n){
    let ans = 1;
    for(let i=1;i<=n;i++){
        ans*=i;
    }
    return ans;
}


let newans =memoise(fact);
console.log(newans(5))
function add(num){
    if(!num) return 0;

    return function helper(val){
        if(!val) return num;

        num+=val;
        return helper ;
    }

}

console.log(add());
console.log(add(1)());
console.log(add(1)(2)());
console.log(add(1)(2)(3)());




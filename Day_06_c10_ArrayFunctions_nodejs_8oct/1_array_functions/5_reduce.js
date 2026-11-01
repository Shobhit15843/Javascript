//sum
let arr = [1,2,3,4,5];

let newtotal = arr.reduce(function (acc,currval){
    console.log(`acc = ${acc} and currva; ${currval}`)
    return acc + currval
},0)
console.log(newtotal)

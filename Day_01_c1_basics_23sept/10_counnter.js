function createcounter(){
    let count =0;

    return function (){
        count++;
        return count;
    }




}



let counter1 =createcounter();
let counter2= createcounter();

console.log(counter1());// 1
console.log(counter1());// 2
console.log(counter1());// 3
console.log(counter1());// 4

console.log(counter2());// 1
console.log(counter2());// 2
console.log(counter2());// 3
console.log(counter2());// 4




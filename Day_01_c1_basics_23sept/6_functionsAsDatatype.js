let a=10;//number is a datatype we can store it inside a variable
console.log(a);
a=function hello(){//function is also datatype we can store it too 
    console.log("hello")
}

a();


//in genral so we can skip function name
a=function (){
    console.log("name htadiya")
}
a();
console.log(a) //observe this output [Function: a]

console.log(a.toString());//indr ka content 
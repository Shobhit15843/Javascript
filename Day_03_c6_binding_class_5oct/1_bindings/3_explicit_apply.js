function hello(name , age){
    console.log(this , ` name : ${name} and age : ${age}`)

}


let obj1= {a:1};
let obj2= {b:2};

//function_name.apply(context ,[arg1,arg2...])

hello.apply(obj1 ,["shobhit" ,23]);
hello.apply(obj2 ,["shot" ,13]);


hello("abc" ,10000) //default binding



//other exAample of implict

function showInfo(){
    console.log(this);
}

let student = {
    name: "Shobhit",
    age: 23,
    info: showInfo   // yaha function ko property banaya
};

student.info(); 



function hello(name , age){
    console.log(this , ` name : ${name} and age : ${age}`)

}


let obj1= {a:1};
let obj2= {b:2};

//function_name.bind(context ,arg1,arg2...)

let fun  = hello.bind(obj1 ,"shobhit" ,23);
let fun1 = hello.bind(obj2 ,"shot" ,13);

fun();
fun1();

let fun3 = hello.bind(obj1);
fun3("shooy " ,45);





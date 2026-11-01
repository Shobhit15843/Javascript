function hello(name , age){
    console.log(this , ` name : ${name} and age : ${age}`)

}


let obj1= {a:1};
let obj2= {b:2};

//function_name.call(context ,arg1,arg2)

hello.call(obj1 ,"shobhit" ,23);
hello.call(obj2 ,"shot" ,13);


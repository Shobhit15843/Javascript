function sayhello(){



    return function saygood(){
        console.log("u are good")
    }
}

let fun=sayhello();
// console.log(fun)
fun();

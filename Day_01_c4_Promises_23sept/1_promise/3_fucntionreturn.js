

function hello() {

    console.log("Hello");

    return function (){
        console.log("world")
    }
}

hello()(); // hello() function return karega, and we can call it again

// Another way of doing this
console.log("other")
let f = hello();
f();
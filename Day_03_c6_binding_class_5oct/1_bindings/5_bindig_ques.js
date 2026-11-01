function hello() {
    console.log(this);

   let innerfun = ()=> {
        console.log("Inner fun", this);
    }

    innerfun();
}

let obj = { a: 1 };
hello.call(obj);

// { a: 1 }
// Inner fun { a: 1 }


//conept of lamba function - for same input ,oitput willnever chnge

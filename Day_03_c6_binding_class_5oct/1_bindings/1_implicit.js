//execution context -  jaha program run ho rha h
let obj = {
    a:1,
    b : 'hello',
    print(){
        console.log(this);
        this.c="new c added inside ";
    }
}

//implicit binding - this will point to itself
obj.print();
console.log(obj);




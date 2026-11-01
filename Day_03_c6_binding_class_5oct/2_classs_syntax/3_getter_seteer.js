// Syntactic Sugar
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    print() {
        console.log(this.name, this.age)
    }

//getter and setter are used as property not as funcrtion
    get getname(){
        return this.name;

    }

    set setname(newmane){
        this.name=newmane;

    }


}

let p = new Person("Kartik", 25);
console.log(p.getname);
p.setname="shobhit";
console.log(p.getname)


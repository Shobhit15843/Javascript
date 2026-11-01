//objects store key and value pair 
let person={
    //key:value
    name:"ashish",
    age:20,
    college:"bpit",
    "":"empty space hu mein",
    " ":"ek space hu mien",
    "last name":"gupta"
}

console.log(person);
console.log("name",person.name);
console.log("age",person.age);
console.log("college",person.college);

//another way 
console.log("name",person["name"]);
console.log("age",person["age"]);
console.log(person[""]);//ab yha dot opertator thodi use ho payega
console.log(person[" "]);
console.log(person["last name"]);


//for-in- loop
for(let k in person){
    console.log(k," ",person[k])
}
person["country"]="india";
console.log(person)

delete person.country;
console.log(person)
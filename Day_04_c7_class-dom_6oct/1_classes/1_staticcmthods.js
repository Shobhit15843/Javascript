//statci memebrers they belong to classes
//non static belongs to object

class Person {
    constructor(name,age){
        this.name=name;
        this.age =age;
    }


    static Addarray(){
        let arr = [1,2,3,4,5];
        let sum=0 ;
        for(let i =0 ;i<arr.length;i++) sum+=arr[i];


        return sum;
    }



   
}


 let p =new Person("shobhit" , 34);
 console.log(p.Addarray);//ERROR DEGA
 console.log(Person.Addarray()) //static class kkki property hoti h 
    
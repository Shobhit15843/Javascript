const fssync= require('fs')
const fs= require("fs/promises")
const path = require("path")

class Todos{


    static addtask(name){
        let filename = path.join(__dirname,"Todos.json")
        // fs.writeFile(filename, name)
        //   .then(() => {
        //     console.log("done writing");
        //   })
        //   .catch((err) => {
        //     console.log(err);
        //   });
        

        //----hum dorectly aise write nhi kr skte
        //read first 

        //1.read file
        fs.readFile(filename,'utf-8')
          .then(data=>{
            data=JSON.parse(data);
            data.push(name)
            fs.writeFile(filename,JSON.stringify(data))
               .then(()=>{
                console.log("file written success")
               })
               .catch(err=>{
                console.log(err)
               })
            
          })

        


    }
    static deletetask(name){
         let filename = path.join(__dirname,"Todos.json")
        fs.readFile(filename,'utf-8')
          .then(data=>{
            data=JSON.parse(data);
            data=data.filter(d=> d!=name);
            fs.writeFile(filename,JSON.stringify(data))
               .then(()=>{
                console.log("file deleted success")
               })
               .catch(err=>{
                console.log(err)
               })
            
          })

    }
    static updatetask(oldname ,newname){
          let filename = path.join(__dirname,"Todos.json")
        fs.readFile(filename,'utf-8')
          .then(data=>{
            data=JSON.parse(data);
            data=data.map(d=> {
                if(d==oldname){
                    oldname=newname;
                }
                return oldname
            });
            fs.writeFile(filename,JSON.stringify(data))
               .then(()=>{
                console.log("file updated success")
               })
               .catch(err=>{
                console.log(err)
               })
            
          })
    }
    static getalltask(){
         let filename = path.join(__dirname,"Todos.json")
      let data=  fssync.readFileSync(filename,"utf-8")
        return JSON.parse(data)
    }
   


}



//Todos.addtask("cricket");
 // Todos.addtask("hockey");
//  Todos.addtask("coding");

//Todos.updatetask("hockey", " men hockey");

 //Todos.deletetask("cricket");

 console.log(Todos.getalltask());

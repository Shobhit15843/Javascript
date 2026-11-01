const fs= require("fs"); //ye node k sath ata  h 
const path= require("path"); //to join paths

//let filename= __dirname+'/'+"song.txt";
//current file k parent tk ka nam --dirname

let filename =path.join(__dirname,'song.txt')

fs.writeFile(filename ,"hello world" ,(err)=>{
    if(err) throw err;
    console.log("file written sucess")
})

console.log(" im other code") // async h na toh pehle aueyga 
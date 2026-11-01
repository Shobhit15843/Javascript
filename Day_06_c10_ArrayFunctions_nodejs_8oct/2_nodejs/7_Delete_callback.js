const fs= require("fs"); //ye node k sath ata  h 
const path= require("path"); //to join paths

//let filename= __dirname+'/'+"song.txt";
//current file k parent tk ka nam --dirname

let filename =path.join(__dirname,'song.txt')
fs.unlink(filename,(err)=>{
    if(err) throw err;
    console.log("deleted")
})
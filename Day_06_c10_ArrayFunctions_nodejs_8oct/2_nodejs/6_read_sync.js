const fs= require("fs"); //ye node k sath ata  h 
const path= require("path"); //to join paths

//let filename= __dirname+'/'+"song.txt";
//current file k parent tk ka nam --dirname

let filename =path.join(__dirname,'song.txt')
let data =fs.readFileSync(filename,"utf-8")
    console.log(data)

console.log("i m another read")
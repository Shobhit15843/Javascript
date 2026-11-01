const fs = require("fs/promises");
const path = require("path");

let filename = path.join(__dirname, "song.txt");
fs.writeFile(filename, "hey i m ok", {
  flag: "a", // to append more , not neccesary
})
  .then(() => {
    console.log("good");
  })
  .catch((err) => {
    console.log(err);
  });

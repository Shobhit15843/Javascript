//way to create element in html 
let li = document.createElement('li');
console.log(li)

//add text kra
li.innerText ="avatar"

//class lgai
li.classList.add("movie")

//to add on movielist 
let movielist= document.querySelector(".movielist")
movielist.appendChild(li)
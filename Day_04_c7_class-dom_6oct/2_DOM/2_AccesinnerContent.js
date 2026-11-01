//access the inner content
//1. innertext
//2.nnerhtml
 
let h = document.querySelector(".movielist")
console.log(h.innerHTML);
console.log(h.innerText);


h.innerHTML += `<li>meri movie</li>`

h.innerText += `<li>meri movie</li>`


//ye nhi chlega  
let movies =document.querySelectorAll(".movie");
console.log(movies)
movies.push( `<li>meri movie</li>`) // allowed nhi h 
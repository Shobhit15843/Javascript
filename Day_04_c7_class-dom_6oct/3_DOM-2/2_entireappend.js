let movielist = document.querySelector(".movielist");

let arr = ["avatar", "harry potter", "spiderman", "krrish"];
for (let e of arr) {
  let li = document.createElement("li");
  li.innerText = e;
  li.classList.add("movie");
  movielist.appendChild(li);
}

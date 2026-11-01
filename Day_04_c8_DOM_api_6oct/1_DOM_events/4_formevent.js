 let google = document.querySelector("#google");
 google.addEventListener('submit',(ev)=>{
    ev.preventDefault();
    console.log(ev.target.children[0].value)
    window.location=`https://www.google.com/search?q=${ev.target.children[0].value}`

 })
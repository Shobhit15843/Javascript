let input = document.querySelector('#input')
let showkeys =document.querySelector('.showkeys')
input.addEventListener('keypress',(ev)=>{
   // console.log(ev.key)
    //console.log("key is pressed")
    showkeys.innerText += ev.key;
})

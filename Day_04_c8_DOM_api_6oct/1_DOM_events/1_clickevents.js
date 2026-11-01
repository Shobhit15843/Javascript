let h1 =document.querySelector('h1')
// h1.onclick = ()=>{
//     alert("mereko kyu dabaya")
// }
//  console.log(h1)

// h1.onclick = ()=>{
//     alert("amother function")
// }

//override krdeta h  onclick mein 

h1.addEventListener('click',()=>{
    console.log("why pressing me")
})


let btn =document.querySelector('button');
btn.addEventListener('click' ,()=>{
   document.querySelector('body').classList.toggle('theme')

   
})

btn.addEventListener('dblclick',()=>{
    console.log("do baar")
})
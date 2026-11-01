let form =document.querySelector('#forms');
let input = document.querySelector('input');
let button =document.querySelector('button');
let platform =document.querySelector('#platform');

form.addEventListener('submit',(ev)=>{
    ev.preventDefault();
    // console.log(platform.value)
    // console.log(input.value)

    if(platform.value=="google"){
        window.location=`https://www.google.com/search?q=${input.value}`
    }
    else{
          window.location=`https://www.bing.com/search?q=${input.value}`

    }

})
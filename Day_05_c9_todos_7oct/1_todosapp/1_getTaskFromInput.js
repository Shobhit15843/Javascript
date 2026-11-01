let button  = document.querySelector('button')
let input = document.querySelector('input')


button.addEventListener("click" ,()=>{
    let inputdata = input.value.trim();
    //console.log(inputdata);
    input.value="";
    if(inputdata){
        console.log(inputdata)
    }
})
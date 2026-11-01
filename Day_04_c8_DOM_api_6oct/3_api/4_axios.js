
let button = document.querySelector('button')
let url = "https://jsonplaceholder.typicode.com/todos";

let tasklist =document.querySelector("#tasklist")
function addtotasklist(data){
    for(let i =0 ;i<data.length ;i++){
        const ele =data[i];
      let li = document.createElement('li');
      li.innerText= ele.title;
      tasklist.appendChild(li)
    }

}

button.onclick=()=>{
    axios.get(url)
.then((data)=>{
  data=data.data;
  addtotasklist(data);
})
.catch((data)=>{
    console.log(data)
})

}


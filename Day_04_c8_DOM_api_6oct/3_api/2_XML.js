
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

let xhr = new XMLHttpRequest();

xhr.open("GET" , url);

button.onclick=()=>{
    xhr.send();
}

xhr.onload=(data)=>{
    //json data receive hua
    data =data.target.response;
    //data is string by default , to convert it to js obj we use json.parse()
    data=JSON.parse(data);
    // console.log(data)
    addtotasklist(data);
}


xhr.onerror=(err)=>{
    console.log(err)
}
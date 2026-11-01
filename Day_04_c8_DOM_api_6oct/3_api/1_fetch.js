let tasklist =document.querySelector("#tasklist")
function addtotasklist(data){
    for(let i =0 ;i<data.length ;i++){
        const ele =data[i];
      let li = document.createElement('li');
      li.innerText= ele.title;
      tasklist.appendChild(li)
    }

}



let url = "https://jsonplaceholder.typicode.com/todos";
fetch(url)
  .then((data) => {
    return data.json();
  })
  .then((data) => {
    // console.log(data);
    addtotasklist(data);
    
  })

  .catch((err) => {
    console.log(msg);
  });

let button  = document.querySelector('button')
let input = document.querySelector('input')
let tasklist = document.querySelector("ul")


function AddTaskToTasklist(inputdata){
      let li = document.createElement('li');
       li.innerText = inputdata;
       let btn1 = document.createElement('button')
       btn1.innerText ="↓";
       btn1.classList.add("decrease-priority")

       let btn2 = document.createElement('button')
       btn2.innerText= "↑"
        btn2.classList.add("increase-priority")

       let btn3 = document.createElement('button')
       btn3.innerText= "❌"
       btn3.classList.add("delete-task")

       let btn4 = document.createElement('button')
        btn4.innerText="📝"
        btn4.classList.add("update-task")

        // console.log(btn1);
        // console.log(btn2);
        // console.log(btn3);
        // console.log(btn4);

        li.appendChild(btn1)
        li.appendChild(btn2)
        li.appendChild(btn3)
        li.appendChild(btn4)

        tasklist.appendChild(li)

      

}

let todos=[
    { task : "cricket" , currentID: 1} ,
    { task : "hockey" , currentID: 2}
];
let currentID =todos.length+1;
class Todos{
    static addTask(inputdata){
         let li = document.createElement('li');
       li.innerText = inputdata;
       let btn1 = document.createElement('button')
       btn1.innerText ="↓";
       btn1.classList.add("decrease-priority")

       let btn2 = document.createElement('button')
       btn2.innerText= "↑"
        btn2.classList.add("increase-priority")

       let btn3 = document.createElement('button')
       btn3.innerText= "❌"
       btn3.classList.add("delete-task")

       let btn4 = document.createElement('button')
        btn4.innerText="📝"
        btn4.classList.add("update-task")

        // console.log(btn1);
        // console.log(btn2);
        // console.log(btn3);
        // console.log(btn4);

        li.appendChild(btn1)
        li.appendChild(btn2)
        li.appendChild(btn3)
        li.appendChild(btn4)


        

        tasklist.appendChild(li)


        //adding task to todos array---------
        todos.push({
        task: inputdata,
        currentIDid : currentID++
       });
       console.log(todos)


    }
}

button.addEventListener("click" ,()=>{
    let inputdata = input.value.trim();
    //console.log(inputdata);
    input.value="";
    if(inputdata){
       // console.log(inputdata)
       //AddTaskToTasklist(inputdata);
       Todos.addTask(inputdata);
      

     





    }
})
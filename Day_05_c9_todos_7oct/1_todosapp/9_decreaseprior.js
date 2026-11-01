let button = document.querySelector("button");
let input = document.querySelector("input");
let tasklist = document.querySelector("ul");

function AddTaskToTasklist(inputdata) {
  let li = document.createElement("li");
  li.innerText = inputdata;
  let btn1 = document.createElement("button");
  btn1.innerText = "↓";
  btn1.classList.add("decrease-priority");

  let btn2 = document.createElement("button");
  btn2.innerText = "↑";
  btn2.classList.add("increase-priority");

  let btn3 = document.createElement("button");
  btn3.innerText = "❌";
  btn3.classList.add("delete-task");

  let btn4 = document.createElement("button");
  btn4.innerText = "📝";
  btn4.classList.add("update-task");

  // console.log(btn1);
  // console.log(btn2);
  // console.log(btn3);
  // console.log(btn4);

  li.appendChild(btn1);
  li.appendChild(btn2);
  li.appendChild(btn3);
  li.appendChild(btn4);

  tasklist.appendChild(li);
}

let todos = [
  { task: "cricket", currentID: 1 },
  { task: "hockey", currentID: 2 },
  { task: "football", currentID: 3 },
  { task: "gym", currentID: 4 },
];
let currentID = todos.length + 1;
class Todos {
  static addTask(inputdata, initialloading) {
    let li = document.createElement("li");
    li.innerText = inputdata;
    li.setAttribute("id", inputdata);
    let btn1 = document.createElement("button");
    btn1.innerText = "↓";
    btn1.classList.add("decrease-priority");

    let btn2 = document.createElement("button");
    btn2.innerText = "↑";
    btn2.classList.add("increase-priority");

    let btn3 = document.createElement("button");
    btn3.innerText = "❌";
    btn3.classList.add("delete-task");

    let btn4 = document.createElement("button");
    btn4.innerText = "📝";
    btn4.classList.add("update-task");

    // console.log(btn1);
    // console.log(btn2);
    // console.log(btn3);
    // console.log(btn4);

    li.appendChild(btn1);
    li.appendChild(btn2);
    li.appendChild(btn3);
    li.appendChild(btn4);

    tasklist.appendChild(li);

    //adding task to todos array---------

    if (!initialloading) {
      todos.push({
        task: inputdata,
        currentID: currentID++,
      });
      console.log(todos);
    }
  }

  static refreshTodos() {
    for (let i = 0; i < todos.length; i++) {
      this.addTask(todos[i].task, true);
    }
  }

  static increasepriority() {}
}

function deleteTaskFromDom(inputdata) {}

//call this funtion initally
Todos.refreshTodos();

button.addEventListener("click", () => {
  let inputdata = input.value.trim();
  //console.log(inputdata);
  input.value = "";
  if (inputdata) {
    // console.log(inputdata)
    //AddTaskToTasklist(inputdata);
    Todos.addTask(inputdata);
  }
});

//delete task from dom--------

tasklist.addEventListener("click", (ev) => {
  let target = ev.target;
  if (target.classList.contains("delete-task")) {
    // let taskname =target.parentElement.innerText; // isse poora li aayega , nam kasie le bs
    let taskname = target.parentElement.getAttribute("id");

    console.log(taskname);
    target.parentElement.remove();
    // console.log(todos)
    //problem ye ai ki bs dom ye delete hua todos array se nhi
    //remove from todos as well

    let index;
    for (let i = 0; i < todos.length; i++) {
      if (todos[i].task == taskname) {
        index = i;
        break;
      }
    }
    console.log(index);
    let partA = todos.slice(0, index);
    let partB = todos.slice(index + 1);
    todos = [...partA, ...partB];
    console.log(todos);
  }

  if (target.classList.contains("increase-priority")) {
    let taskname = target.parentElement.getAttribute("id");

    console.log(taskname);
    let index;
    for (let i = 0; i < todos.length; i++) {
      if (todos[i].task == taskname) {
        index = i;
        break;
      }
    }
    console.log(index);
    let temp = todos[index-1];
    todos[index-1] =todos[index];
    todos[index]=temp;
    console.log(todos)

       let li = target.parentElement;   // yeh actual <li> hai
    let prev = li.previousElementSibling;

    if(prev){
        tasklist.insertBefore(li, prev);  // li ko prev ke upar le aayega
    }





  }


  if (target.classList.contains("decrease-priority")) {
    let taskname = target.parentElement.getAttribute("id");

    console.log(taskname);
    let index;
    for (let i = 0; i < todos.length; i++) {
      if (todos[i].task == taskname) {
        index = i;
        break;
      }
    }
    console.log(index);
    let temp = todos[index];
    todos[index] =todos[index+1];
    todos[index+1]=temp;
    console.log(todos)

       let li = target.parentElement;   // yeh actual <li> hai
    let next = li.nextElementSibling;

    if(next){
        tasklist.insertBefore(next ,li);  // li ko prev ke neeche le aayega
    }





  }
});

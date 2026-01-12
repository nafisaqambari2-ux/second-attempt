const addBtn = document.getElementById("addBtn");
const error = document.getElementById("erroe");
const saveBtn = document.getElementById("addTodo");
const containerForm = document.getElementById("container"); 
const todoContainer = document.getElementById("todoContainer"); 
const todoList = [];
let message ="";

addBtn.addEventListener("click",()=>{
    if(containerForm.classList.contains("hidden")){
        containerForm.classList.remove("hidden");
        containerForm.classList.add("flex");
    }
    else{
        containerForm.classList.remove("flex");
        containerForm.classList.add("hidden");
    }
});


saveBtn.addEventListener("click",(e)=>{
    e.preventDefault();
    //   message ="";
    saveTodo();
    todoContainer.innerHTML = "";
    todoList.map(todo=>{
        showTodo();
    });
  
   
    if(message.length>0){
        const h1 = document.createElement("h1");
   h1.textContent = message;
   error.appendChild(h1);
}
});
function saveTodo(){
    //  error.innerHTML = "";
const input = document.getElementById("input").value;
const order = document.getElementById("order").value;
if(input !==""){


    const savetodo= {
        myTodo :input,
        importance: order
        // completed: false,
    }
  
    todoList.push(savetodo);
      message ="";
}
  else{
       message = "لطفا بک لیستی اضاقه نموده و دوباره تلاس نما یید"
    }
}
function showTodo(todo){
    const div = document.createElement("div");
    todoContainer.appendChild (div);
    div.classList.add("todocontainer");
    const h1 = document.createElement("h1");
    h1.textContent = todo.myTodo;
    const circle = document.createElement("div");
    div.append(circle,h1);
    if(todo.importance === "important"){
        circle.classList.add("im");
    }
    else if(todo.importance === "optional"){
        circle.classList.add("optional");
    }
    else{
        circle.classList.add("normal");
    }
}

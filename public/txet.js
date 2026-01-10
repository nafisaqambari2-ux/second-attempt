const addBtn = document.getElementById("addBtn");
const error = document.getElementById("erroe");
const saveBtn = document.getElementById("addTodo");
const containerForm = document.getElementById("container"); 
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
       const h1 = document.createElement("h1");
    e.preventDefault();
      message ="";
    saveTodo();
  
   
    if(message.length>0){
   h1.textContent = message;
   error.appendChild(h1);
}
});
function saveTodo(){
    const input1 = document.getElementById("input").value;
const order = document.getElementById("order").value;
if(input1 !==""){


    const savetodo= {
        myTodo:input1,
        imortance: order
    }
  
    todoList.push(savetodo);
      message ="";
}
  else{
       message = "لطفا بک لیستی اضاقه نموده و دوباره تلاس نما یید"
    }
}


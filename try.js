const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

const addtodo = () => {
  const inputText = inputBox.value.trim();
  if(inputText.length <= 0){
    alert("enter somthing");
    return false;
  }
  const li = document.createElement("li");
  const p = document.createElement("p");

  p.innerHTML=inputText;
  li.appendChild(p)

  todoList.appendChild(li);
  inputBox.value="";
}

addBtn.addEventListener("click",addTodo);
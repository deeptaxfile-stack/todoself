const inputBox = document.getElementById("inputBox");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

const addTodo = () => {
  const inputText = inputBox.value.trim();
  if (inputText.length <= 0) {
    alert("enter somthing");
    return false;
  }
  //create p tag
  const li = document.createElement("li");
  const p = document.createElement("p");
  p.innerHTML = inputText;
  li.appendChild(p);

  //Create edit Btn
  const editBtn = document.createElement("button");
  editBtn.innerText = "edit";
  editBtn.classList.add("Btn", "editBtn");
  li.appendChild(editBtn);

  //create delete btn
  const deleteBtn = document.createElement("button");
  deleteBtn.innerText = "remove";
  deleteBtn.classList.add("Btn", "deleteBtn");
  li.appendChild(deleteBtn);

  todoList.appendChild(li);
  inputBox.value = "";
};

const updateTodo = (e) => {
    // console.log(e.target.innerHTML);  
    if(e.target.innerHTML === "remove"){
        // console.log(e.target.parentElement);
        todoList.removeChild(e.target.parentElement);
    }
}


addBtn.addEventListener("click", addTodo);
todoList.addEventListener("click",updateTodo);
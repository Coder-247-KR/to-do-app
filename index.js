const addBtn =document.getElementById("add-task");
const Input =document.querySelector("#todo-input");
const List =document.querySelector("#todo-list");

addBtn.addEventListener("click", () => {
    const taskText= Input.value;

    const li =document.createElement("li");
    li.textContent=taskText;

    const delBtn =document.createElement("button");
    delBtn.textContent="❌";
    delBtn.onclick= ()=> (li.remove());

    li.appendChild(delBtn);

    List.appendChild(li);

    Input.value="";

})
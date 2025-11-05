const todoInput = document.querySelector(".todo-input");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const filterOption = document.querySelector(".filter-todo");

document.addEventListener("DOMContentLoaded", getLocalTodos);
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
filterOption.addEventListener("click", filterTodo);

function addTodo(event) {
  //enlever valeur par defaut de event
  event.preventDefault();
  //empeche la creation d'une liste sans tache
  if (!todoInput.value.lenght) {
    alert("le champ AJOUT est vide");
    return;
  }
  //creation todoDiv
  const todoDiv = document.createElement("div");
  todoDiv.classList.add("todo");
  //creation li
  const newTodo = document.createElement("li");
  newTodo.innerHTML = todoInput.value;
  newTodo.classList.add("todo-item");
  todoDiv.appendChild(newTodo);
  //AJOUT AU STOCKAGE LOCAL
  saveLocalTodos(todoInput.value);

  //creation du bouton check
  const completeButton = document.createElement("button");
  completeButton.innerHTML = '<i class="fas fa-circle-check"></li>';
  completeButton.classList.add("complete-btn")
  todoDiv.appendChild(completeButton);

  //creation du bouton trash
  const trashButton = document.createElement("button");
  trashButton.innerHTML = '<i class="fas fa-trash"></li>';
  trashButton.classList.add("trash-btn");
  todoDiv.appendChild(trashButton);

  //ajout todoDiv a la todoList
  todoList.appendChild(todoDiv);

  //vider le champ input
  todoInput.value = "";
}

//fonstion modifier et supprimer
function deleteCheck(e) {
  const item = e.target;
  //supprime
  if (item.classList.contains("trash-btn")) {
    const todo = item.parentElement;
    todo.classList.add("slide");
    //animation
    removeLocalTodos(todo);
    todo.addEventListener("transitionend", function () {
      todo.remove();
    });
  }
  //modifier
  if (item.classList.contains("complete-btn")) {
    const todo = item.parentElement;
    todo.classList.toggle("completed");
  }
}
//filtrer les elements
function filterTodo(e) {
  //rercupere chaque enfant de ul
  const todos = todoList.childNodes;
  todos.forEach(function (todo) {
    switch (e.target.value) {
      //affiche tous les elements
      case "all":
        todo.style.display = "flex";
        break;
        //affiche les elements completes
      case "complete":
        if (todo.classList.contains("completed")) {
          todo.style.display = "flex";
        } else {
          todo.style.display = "none";
        }
        break;
        //affiche les elements incompletes
      case "incomplete":
        if (!todo.classList.contains("completed")) {
          todo.style.display = "flex";
        } else {
          todo.style.display = "none";
        }
        break;
    }
  });
}
//sauvegarder les elements
function saveLocalTodos(todo) {
  let todos;
  //verifier s'il y a un element sauvegarder
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  
  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
}

function getLocalTodos() {
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }
  
  todos.forEach(function (todo) {
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");
    const newTodo = document.createElement("li");
    newTodo.innerHTML = todo;
    newTodo.classList.add("todo-item");
    todoDiv.appendChild(newTodo);

    const completeButton = document.createElement("button");
    completeButton.innerHTML = '<i class="fas fa-circle-check"></i>';
    completeButton.classList.add("complete-btn")
    todoDiv.appendChild(completeButton);

    const trashButton = document.createElement("button");
    trashButton.innerHTML = '<i class="fas fa-trash"></i>';
    trashButton.classList.add("trash-btn");
    todoDiv.appendChild(trashButton);

    todoList.appendChild(todoDiv);
  });
}

function removeLocalTodos(todo) {
   // Récupérer les todos du localStorage
  let todos;
  if (localStorage.getItem("todos") === null) {
    todos = [];
  } else {
    todos = JSON.parse(localStorage.getItem("todos"));
  }

   // Récupérer le texte du todo (le premier enfant du <li>)
  const todoText = todo.children[0].innerText;
  // Trouver l’index du todo dans le tableau
    const index = todos.indexOf(todoText);

  // Supprimer du tableau si trouvé
  if (index > -1) {
    todos.splice(index, 1);
  }
  // Mettre à jour le localStorage
  localStorage.setItem("todos", JSON.stringify(todos));
}

// 1. FIND an element
const title = document.querySelector("#title"); // # = id
const note = document.querySelector(".note"); // . = class

// 2. READ it
console.log(title.textContent); // "Hello"

// 3. CHANGE it
title.textContent = "Welcome!";
title.style.color = "blue";
note.classList.add("highlight"); // add a CSS class

// 4. CREATE a new element and add it
const list = document.querySelector("#list");
const item = document.createElement("li");
item.textContent = "Buy milk";
list.appendChild(item);
const btn = document.querySelector("#btn");
const message = document.querySelector("#message");
const input = document.querySelector("#name");

// When the button is clicked...
btn.addEventListener("click", function () {
  message.textContent = "You clicked the button!";
});

// When the user types...
input.addEventListener("input", function (event) {
  message.textContent = "Hello, " + event.target.value;
});
const button = document.querySelector("#loadBtn"); // DOM
const lis = document.querySelector("#userList"); // DOM

button.addEventListener("click", loadUsers); // Events

async function loadUsers() {
  // Async
  const response = await fetch(
    // Fetch
    "https://jsonplaceholder.typicode.com/users",
  );
  const users = await response.json();

  lis.innerHTML = ""; // clear old items
  for (const user of users) {
    const li = document.createElement("li"); // DOM
    li.textContent = user.name + " (" + user.email + ")";
    lis.appendChild(li);
  }
}
const button = document.getElementById("changeBtn");
const title = document.getElementById("title");

button.addEventListener("click", function () {
  title.textContent = "JavaScript is Working!";
  title.style.color = "green";
});
let person = { name: "mosh", age: 39 };
console.log(person);

const button = document.getElementById("changeBtn");
const title = document.getElementById("title");

button.addEventListener("click", function () {
  title.textContent = "JavaScript is Working!";
  title.style.color = "green";
});

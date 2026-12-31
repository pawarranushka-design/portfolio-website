const button = document.getElementById("theme");

button.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  button.textContent = isDark ? "Light mode" : "Dark mode";
});
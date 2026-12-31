const projects = [
  { title: "Portfolio Website", text: "A responsive website with dark mode.", link: "https://github.com/pawarranushka-design/portfolio-website" },
  { title: "Projects App", text: "A small app made with ES6 modules.", link: "modules-app/" }
];

// show project cards
document.getElementById("project-list").innerHTML = projects
  .map(p => `<article class="card"><h3>${p.title}</h3><p>${p.text}</p><a href="${p.link}">Open ${p.title}</a></article>`)
  .join("");

// theme, saved in localStorage
const themeButton = document.getElementById("theme");

function setTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
}

setTheme(localStorage.getItem("theme") === "dark");

themeButton.addEventListener("click", () => {
  const isDark = !document.body.classList.contains("dark");
  setTheme(isDark);
  localStorage.setItem("theme", isDark ? "dark" : "light");
});

// mobile menu
const menu = document.getElementById("menu");
const nav = document.getElementById("nav");

menu.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", isOpen);
});

nav.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", false);
});

// contact form validation
const form = document.getElementById("contact-form");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  let valid = true;

  ["name", "email", "message"].forEach(id => {
    const value = document.getElementById(id).value.trim();
    let error = "";

    if (value === "") {
      error = "This field is required.";
    } else if (id === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      error = "Enter a valid email.";
    }

    document.getElementById(id + "-error").textContent = error;
    if (error) valid = false;
  });

  document.getElementById("status").textContent = valid
    ? "Form is valid. This is a demo, so the message is not sent."
    : "";
  if (valid) form.reset();
});
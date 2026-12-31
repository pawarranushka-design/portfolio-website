import { formatTech } from "./utils.js";

export default function renderProjects(projects) {
  const box = document.getElementById("projects");

  projects.forEach((project) => {
    const title = document.createElement("h2");
    title.textContent = project.name;

    const info = document.createElement("p");
    info.textContent = formatTech(project.tech);

    box.append(title, info);
  });
}
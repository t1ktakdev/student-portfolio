"use strict";

const html = document.documentElement;
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const menuToggle = document.getElementById("menuToggle");
const primaryNav = document.getElementById("primaryNav");
const search = document.getElementById("projectSearch");
const categorySelect = document.getElementById("projectCategory");
const projectGrid = document.getElementById("projectGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");

function storedTheme() {
  try { return localStorage.getItem("t1ktakdev-theme"); } catch (_) { return null; }
}

function setTheme(value) {
  const theme = value === "light" ? "light" : "dark";
  html.dataset.theme = theme;
  themeToggle.setAttribute("aria-label", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
  themeToggle.setAttribute("title", "Switch to " + (theme === "dark" ? "light" : "dark") + " theme");
  themeIcon.textContent = theme === "dark" ? "☼" : "☾";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === "dark" ? "#0d141b" : "#f6f7f3";
}

setTheme(storedTheme() || "dark");
themeToggle.addEventListener("click", function() {
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  setTheme(next);
  try { localStorage.setItem("t1ktakdev-theme", next); } catch (_) { /* Private browsing */ }
});

function closeMenu() {
  primaryNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
}
menuToggle.addEventListener("click", function() {
  const isOpen = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
primaryNav.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", closeMenu);
});
document.addEventListener("keydown", function(event) {
  if (event.key === "Escape" && primaryNav.classList.contains("open")) {
    closeMenu();
    menuToggle.focus();
  }
});

function makeProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card";

  const top = document.createElement("div");
  top.className = "project-top";
  const kind = document.createElement("span");
  kind.className = "project-kind";
  kind.textContent = project.label;
  const link = document.createElement("a");
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.className = "project-link";
  link.setAttribute("aria-label", "Open " + project.name + " repository in new tab");
  link.textContent = "↗";
  top.append(kind, link);

  const heading = document.createElement("h3");
  heading.textContent = project.name;
  const description = document.createElement("p");
  description.textContent = project.description;
  const tags = document.createElement("div");
  tags.className = "project-stack";
  project.stack.forEach(function(item) {
    const tag = document.createElement("span");
    tag.className = "stack-pill";
    tag.textContent = item;
    tags.appendChild(tag);
  });
  card.append(top, heading, description, tags);
  return card;
}

function renderProjects() {
  const shown = filterProjects(search.value, categorySelect.value);
  document.getElementById("resetProjects").hidden =
    !search.value && categorySelect.value === "all";
  projectGrid.replaceChildren(...shown.map(makeProjectCard));
  resultCount.textContent = "Showing " + shown.length + " of " + PROJECTS.length + " projects";
  emptyState.hidden = shown.length > 0;
}

document.getElementById("resetProjects").addEventListener("click", () => {
  search.value = "";
  categorySelect.value = "all";
  renderProjects();
  search.focus();
});

search.addEventListener("input", renderProjects);
categorySelect.addEventListener("change", renderProjects);
renderProjects();

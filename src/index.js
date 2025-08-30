import "./style.css";
import loadHome from "./home.js";
import loadMenu from "./menu.js";
import loadContact from "./contact.js";

function setActive(button) {
  document.querySelectorAll("nav button").forEach((btn) => {
    btn.classList.remove("active");
  });
  button.classList.add("active");
}

function switchTab(loadFunc, button) {
  const content = document.getElementById("content");

  // fade out
  content.classList.remove("show");

  setTimeout(() => {
    // clear and load new content
    content.innerHTML = "";
    loadFunc(); // This will call Home OR Menu OR Contact

    // fade in
    requestAnimationFrame(() => {
      content.classList.add("show");
    });

    setActive(button);
  }, 300); // matches transition speed
}

function initTabs() {
  const homeBtn = document.getElementById("homeBtn");
  const menuBtn = document.getElementById("menuBtn");
  const aboutBtn = document.getElementById("aboutBtn");

  homeBtn.addEventListener("click", () => switchTab(loadHome, homeBtn));

  // MENU will now handle category + product switching internally
  menuBtn.addEventListener("click", () => switchTab(loadMenu, menuBtn));

  aboutBtn.addEventListener("click", () => switchTab(loadContact, aboutBtn));

  // Load Home by default
  switchTab(loadHome, homeBtn);
}

document.addEventListener("DOMContentLoaded", initTabs);

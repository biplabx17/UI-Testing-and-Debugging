import { toggleMenu, closeMenu } from "./menuUtils.js";

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {
    toggleMenu(navLinks);
});

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {
    link.addEventListener("click", function () {
        closeMenu(navLinks);
    });
});
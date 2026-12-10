/* @vitest-environment jsdom */

import { describe, it, expect, beforeEach, vi } from "vitest";

describe("Navigation UI Integration Tests", () => {

    beforeEach(async () => {
        document.body.innerHTML = `
            <button id="menuBtn">Menu</button>

            <nav>
                <ul id="navLinks" class="nav-links">
                    <li><a href="#home">Home</a></li>
                    <li><a href="#about">About</a></li>
                </ul>
            </nav>
        `;

        vi.resetModules();
        await import("./script.js");
    });

    it("should open menu when button is clicked", () => {
        const menuBtn = document.getElementById("menuBtn");
        const navLinks = document.getElementById("navLinks");

        menuBtn.click();

        expect(navLinks.classList.contains("active")).toBe(true);
    });

    it("should close menu when navigation link is clicked", () => {
        const menuBtn = document.getElementById("menuBtn");
        const navLinks = document.getElementById("navLinks");
        const link = navLinks.querySelector("a");

        menuBtn.click();
        link.click();

        expect(navLinks.classList.contains("active")).toBe(false);
    });

});
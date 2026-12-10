// @vitest-environment jsdom
import { describe, it, expect } from "vitest";
import { toggleMenu, closeMenu } from "./menuUtils.js";
describe("Menu Unit Tests", () => {

    it("should open the menu", () => {
        const navLinks = document.createElement("ul");

        toggleMenu(navLinks);

        expect(navLinks.classList.contains("active")).toBe(true);
    });

    it("should close the menu", () => {
        const navLinks = document.createElement("ul");
        navLinks.classList.add("active");

        closeMenu(navLinks);

        expect(navLinks.classList.contains("active")).toBe(false);
    });

});
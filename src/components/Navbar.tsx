import { useEffect, useState, useCallback } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { FiSun, FiMoon } from "react-icons/fi";
import "./styles/Navbar.css";

import logoImg from "../assets/logo/logo.png";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    const metaTheme = document.getElementById("theme-color-meta");
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0B0D10" : "#F8F5EF");
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  useEffect(() => {
    let links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      let element = elem as HTMLAnchorElement;
      element.addEventListener("click", (e) => {
        e.preventDefault();
        let targetId = element.getAttribute("href");
        if (targetId && targetId.startsWith("#")) {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      });
    });
  }, []);

  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          <img src={logoImg} alt="Abhirup De Logo" className="nav-logo" />
          <span>Abhirup</span>
        </a>
        
        <div className="nav-actions">
          <a
            href="mailto:deabhirup68@gmail.com"
            className="navbar-connect"
            data-cursor="disable"
          >
            deabhirup68@gmail.com
          </a>

          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            data-cursor="disable"
          >
            {theme === "light" ? <FiMoon className="theme-icon" /> : <FiSun className="theme-icon" />}
          </button>
        </div>

        <ul>
          <li>
            <a href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;

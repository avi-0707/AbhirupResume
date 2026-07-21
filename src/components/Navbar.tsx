import { useEffect, useState, useCallback } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import { FiSun, FiMoon, FiMenu, FiX } from "react-icons/fi";
import "./styles/Navbar.css";

import logoImg from "../assets/logo/logo.png";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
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

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (targetId && targetId.startsWith("#")) {
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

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
            className="navbar-connect desktop-only"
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

          <button
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Mobile Menu"
            data-cursor="disable"
          >
            {mobileMenuOpen ? <FiX className="menu-icon" /> : <FiMenu className="menu-icon" />}
          </button>
        </div>

        <ul className="desktop-links">
          <li>
            <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a href="#work" onClick={(e) => handleNavClick(e, "#work")}>
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-nav-overlay ${mobileMenuOpen ? "open" : ""}`}>
        <div className="mobile-nav-content">
          <ul className="mobile-links">
            <li>
              <a href="#about" onClick={(e) => handleNavClick(e, "#about")}>
                ABOUT
              </a>
            </li>
            <li>
              <a href="#work" onClick={(e) => handleNavClick(e, "#work")}>
                WORK
              </a>
            </li>
            <li>
              <a href="#contact" onClick={(e) => handleNavClick(e, "#contact")}>
                CONTACT
              </a>
            </li>
          </ul>

          <div className="mobile-connect-box">
            <a href="mailto:deabhirup68@gmail.com" className="mobile-connect-link">
              deabhirup68@gmail.com
            </a>
          </div>
        </div>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;

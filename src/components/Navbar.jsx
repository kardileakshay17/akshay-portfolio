import { useState } from "react";
import { Container } from "react-bootstrap";
import { FiSun, FiMoon, FiDownload, FiMenu, FiX } from "react-icons/fi";
import { profile } from "../data";
import useScrollSpy from "../hooks/useScrollSpy";

const links = ["About", "Skills", "Experience", "Work", "Education", "LinkedIn", "Contact"];
const SECTION_IDS = ["home", ...links.map((link) => link.toLowerCase())];

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);

  return (
    <header className="site-header">
      <Container fluid className="px-3 px-lg-5">
        <nav className="d-flex align-items-center justify-content-between py-3">
          <a href="#home" className="brand">
            {profile.brand.split(".")[0]}
            <span className="brand-dot">.{profile.brand.split(".").slice(1).join(".")}</span>
          </a>

          <div className={`nav-links ${open ? "show" : ""}`}>
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={active === link.toLowerCase() ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2">
            <a className="btn-resume" href={profile.resumeFile} download>
              <FiDownload /> <span>Resume</span>
            </a>
            <button className="btn-icon" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === "dark" ? <FiSun /> : <FiMoon />}
            </button>
            <button
              className="btn-icon menu-btn"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </nav>
      </Container>
    </header>
  );
}

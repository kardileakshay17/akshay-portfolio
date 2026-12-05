import { useEffect, useRef, useState } from "react";
import { Container } from "react-bootstrap";
import { FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import Navbar from "./components/Navbar.jsx";
import SideNav from "./components/SideNav.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Experience from "./components/Experience.jsx";
import Work from "./components/Work.jsx";
import Education from "./components/Education.jsx";
import LinkedInSection from "./components/LinkedInSection.jsx";
import Contact from "./components/Contact.jsx";
import { profile } from "./data.js";

export default function App() {
  // Dark is the default; the toggle in the navbar switches themes
  const [theme, setTheme] = useState("dark");
  const glowRef = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Soft glow that follows the cursor
  useEffect(() => {
    const onMove = (event) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${event.clientX}px, ${event.clientY}px)`;
      }
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div className="cursor-glow" ref={glowRef} />
      <div className="bg-grain" />
      <Navbar theme={theme} toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <SideNav />
      <main>
        <Hero theme={theme} />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <LinkedInSection />
        <Contact theme={theme} />
      </main>
      <footer className="site-footer">
        <Container className="px-4 px-lg-5 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <span>© {new Date().getFullYear()} {profile.name}. Built with React.js.</span>
          <div className="footer-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin /> LinkedIn
            </a>
            <a href={`mailto:${profile.email}`}>
              <FiMail /> Email
            </a>
            <a href="#home">
              Back to top <FiArrowUp />
            </a>
          </div>
        </Container>
      </footer>
    </>
  );
}

import { Container } from "react-bootstrap";
import { FiArrowDown, FiDownload, FiLinkedin, FiGithub, FiMail } from "react-icons/fi";
import { profile } from "../data";
import SceneBackdrop from "./SceneBackdrop";

export default function Hero({ theme }) {
  const chips = ["React.js", "JavaScript", "Django", "Bootstrap"];

  return (
    <section id="home" className="hero">
      <div className="hero-glow" />
      <div className="hero-glow hero-glow--2" />
      <SceneBackdrop variant="hero" theme={theme} />
      <Container className="px-4 px-lg-5">
        <div className="row align-items-center g-5 py-5">
          <div className="col-lg-7">
            <p className="eyebrow">
              <span className="eyebrow-dot" /> {profile.availability} <span className="eyebrow-sep">·</span>{" "}
              {profile.location}
            </p>
            <h1 className="hero-title">
              {profile.heroTitleTop} <br />
              <span className="gradient-text">{profile.heroTitleAccent}</span>
            </h1>
            <p className="hero-role">{profile.role}</p>
            <p className="hero-desc">{profile.heroDescription}</p>

            <div className="hero-buttons">
              <a href="#work" className="btn-main">
                View my work <FiArrowDown />
              </a>
              <a href={profile.resumeFile} download className="btn-ghost">
                Download resume <FiDownload />
              </a>
            </div>

            <div className="hero-socials">
              <a href={`mailto:${profile.email}`} aria-label="Email"><FiMail /></a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FiLinkedin /></a>
              <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FiGithub /></a>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-visual">
              <div className="hero-ring" />
              <div className="hero-blob-accent" />
              <div className="hero-avatar">
                {profile.photo ? (
                  <img src={profile.photo} alt={profile.name} />
                ) : (
                  <span>{profile.initials}</span>
                )}
              </div>
              <span className="floating-icon icon-top">{"{ }"}</span>
              <span className="floating-icon icon-bottom">&lt;/&gt;</span>
              <div className="chip-cloud">
                {chips.map((chip) => (
                  <span key={chip} className="tech-chip">{chip}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="hero-stats row g-3">
          {profile.stats.map((stat) => (
            <div className="col-6 col-md-3" key={stat.label}>
              <div className="hero-stat">
                <div className="hero-stat-value">{stat.value}</div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            </div>
          ))}
        </div>
      </Container>

      <span className="scroll-hint">SCROLL</span>
    </section>
  );
}

import { Container } from "react-bootstrap";
import { FiLinkedin, FiArrowUpRight, FiMapPin } from "react-icons/fi";
import { linkedin, profile } from "../data";

export default function LinkedInSection() {
  return (
    <section id="linkedin" className="section linkedin-section">
      <Container className="px-4 px-lg-5">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <p className="section-label">LinkedIn</p>
            <h2 className="section-title">Let's connect professionally.</h2>
            <p className="section-text">{linkedin.summary}</p>

            <div className="linkedin-focus">
              {linkedin.focus.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <a
              className="btn-main linkedin-cta"
              href={linkedin.url}
              target="_blank"
              rel="noreferrer"
            >
              <FiLinkedin /> View LinkedIn profile <FiArrowUpRight />
            </a>
          </div>

          <div className="col-lg-6">
            <div className="linkedin-card">
              <div className="linkedin-card-head">
                <div className="linkedin-avatar">
                  <img src={profile.photo} alt={profile.name} />
                </div>
                <div>
                  <h3>{profile.name}</h3>
                  <p>{linkedin.headline}</p>
                  <span className="linkedin-location">
                    <FiMapPin /> {profile.location}
                  </span>
                </div>
              </div>

              <div className="linkedin-highlights">
                {linkedin.highlights.map((item) => (
                  <div className="linkedin-highlight" key={item.label}>
                    <small>{item.label}</small>
                    <span>{item.value}</span>
                  </div>
                ))}
              </div>

              <a
                className="linkedin-connect"
                href={linkedin.url}
                target="_blank"
                rel="noreferrer"
              >
                <FiLinkedin /> Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

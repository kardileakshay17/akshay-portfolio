import { Container } from "react-bootstrap";
import { education, certifications, languages } from "../data";

export default function Education() {
  return (
    <section id="education" className="section">
      <Container className="px-4 px-lg-5">
        <p className="section-label">Education</p>
        <h2 className="section-title">Academic background.</h2>

        <div className="row g-4 mt-2">
          <div className="col-lg-7">
            {education.map((item, index) => (
              <div className="edu-card mb-3" key={index}>
                <p className="edu-date">{item.date}</p>
                <h5 className="edu-degree">{item.degree}</h5>
                <p className="edu-school">{item.school}</p>
                <span className="score-badge">{item.score}</span>
              </div>
            ))}
          </div>

          <div className="col-lg-5">
            <div className="info-card mb-3">
              <h6>Certifications</h6>
              <ul>
                {certifications.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="info-card">
              <h6>Technical Languages</h6>
              <div className="lang-list">
                {languages.map((language) => (
                  <span key={language}>{language}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

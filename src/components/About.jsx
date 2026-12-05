import { Container } from "react-bootstrap";
import { FiGrid, FiCode, FiTerminal } from "react-icons/fi";
import { profile } from "../data";

export default function About() {
  return (
    <section id="about" className="section">
      <Container className="px-4 px-lg-5">
        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="about-visual">
              <span className="float-chip chip-a"><FiGrid /></span>
              <span className="float-chip chip-b"><FiCode /></span>
              <span className="float-chip chip-c"><FiTerminal /></span>

              <div className="code-window">
                <div className="code-header">
                  <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
                  <span className="code-file">app.jsx</span>
                </div>
                <div className="code-body">
                  <p><span className="c-purple">const</span> developer = {"{"}</p>
                  <p>&nbsp;&nbsp;name: <span className="c-orange">"Akshay"</span>,</p>
                  <p>&nbsp;&nbsp;stack: [<span className="c-orange">"React"</span>, <span className="c-orange">"Django"</span>],</p>
                  <p>&nbsp;&nbsp;loves: <span className="c-orange">"clean UI + APIs"</span>,</p>
                  <p>&nbsp;&nbsp;erp: <span className="c-orange">"finance · inventory · auth"</span></p>
                  <p>{"}"};</p>
                  <p className="cursor-line">▌</p>
                </div>
              </div>

              <div className="robot" aria-hidden="true">
                <span className="robot-antenna" />
                <div className="robot-head">
                  <span className="robot-eye" />
                  <span className="robot-eye" />
                </div>
                <div className="robot-body" />
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <p className="section-label">About</p>
            <h2 className="section-title">{profile.aboutTitle}</h2>
            {profile.aboutParagraphs.map((paragraph, index) => (
              <p key={index} className="section-text">{paragraph}</p>
            ))}

            <div className="row g-3 mt-4">
              {profile.stats.map((stat) => (
                <div className="col-6" key={stat.label}>
                  <div className="stat-card">
                    <div className="stat-value">{stat.value}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

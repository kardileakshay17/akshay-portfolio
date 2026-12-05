import { Container } from "react-bootstrap";
import { FiCode, FiServer, FiDatabase, FiCpu, FiGrid, FiLayers } from "react-icons/fi";
import { skillGroups } from "../data";

const icons = {
  code: FiCode,
  server: FiServer,
  database: FiDatabase,
  cpu: FiCpu,
  grid: FiGrid,
  layers: FiLayers,
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <Container className="px-4 px-lg-5">
        <p className="section-label">Skills</p>
        <h2 className="section-title">My technical toolkit.</h2>
        <p className="section-subtitle">
          Technologies I use daily to build and ship full-stack applications.
        </p>

        <div className="row g-4 mt-2">
          {skillGroups.map((group) => {
            const Icon = icons[group.icon] || FiCode;
            return (
              <div className="col-md-6" key={group.title}>
                <div className="skill-card h-100">
                  <div className="skill-card-head">
                    <span className="icon-box"><Icon /></span>
                    <h5>{group.title}</h5>
                  </div>
                  {group.skills.map((skill) => (
                    <div className="skill-row" key={skill.name}>
                      <div className="skill-meta">
                        <span>{skill.name}</span>
                        <span className="skill-percent">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div className="skill-fill" style={{ width: `${skill.level}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

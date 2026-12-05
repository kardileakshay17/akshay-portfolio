import { Container } from "react-bootstrap";
import { FiArrowUpRight } from "react-icons/fi";
import { projects } from "../data";

export default function Work() {
  return (
    <section id="work" className="section">
      <Container className="px-4 px-lg-5">
        <p className="section-label">Selected Work</p>
        <h2 className="section-title">Real projects, built and shipped.</h2>
        <p className="section-subtitle">
          Full-stack applications built with Python, Django, React.js and AI integration.
        </p>

        <div className="row g-4 mt-2">
          {projects.map((project) => (
            <div className="col-md-6 col-lg-4" key={project.number}>
              <article className="work-card h-100">
                <div className="work-top">
                  <span className="work-number">{project.number}</span>
                  <span className="work-year">{project.year}</span>
                </div>
                <h4 className="work-title">{project.title}</h4>
                <p className="work-subtitle">{project.subtitle}</p>
                <p className="work-desc">{project.description}</p>
                <ul className="work-list">
                  {project.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
                <div className="work-tags">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <a
                  className="work-link"
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                >
                  View on GitHub <FiArrowUpRight />
                </a>
              </article>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

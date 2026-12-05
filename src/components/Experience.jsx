import { Container } from "react-bootstrap";
import { experience } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <Container className="px-4 px-lg-5">
        <p className="section-label">Experience</p>
        <h2 className="section-title">Where I've made an impact.</h2>

        <div className="timeline mt-5">
          {experience.map((job, index) => (
            <div className="timeline-item" key={index}>
              <span className="timeline-dot" />
              <p className="timeline-date">{job.date}</p>
              <h4 className="timeline-role">{job.role}</h4>
              <p className="timeline-company">{job.company}</p>
              <ul className="timeline-list">
                {job.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

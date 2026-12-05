import { useState } from "react";
import { Container } from "react-bootstrap";
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiMapPin, FiSend } from "react-icons/fi";
import { profile } from "../data";
import SceneBackdrop from "./SceneBackdrop";

export default function Contact({ theme }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSent(false);
  };

  // Same as the reference video: opens the visitor's email app with the message pre-filled
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const contactRows = [
    { icon: FiMail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: FiPhone, label: "Phone", value: profile.phone, href: `tel:${profile.phone}` },
    { icon: FiLinkedin, label: "LinkedIn", value: "akshay-kardile", href: profile.linkedin },
    { icon: FiGithub, label: "GitHub", value: "kardileakshay17", href: profile.github },
    { icon: FiMapPin, label: "Location", value: profile.location },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-glow" />
      <SceneBackdrop variant="contact" theme={theme} />
      <Container className="px-4 px-lg-5">
        <div className="row g-5">
          <div className="col-lg-5">
            <p className="section-label">Contact</p>
            <h2 className="section-title">Let's build something together.</h2>
            <p className="section-text">
              I'm currently open to Full Stack / Python Developer roles. Whether you have
              a role in mind or just want to connect, feel free to reach out.
            </p>

            <div className="contact-list mt-4">
              {contactRows.map((row) => {
                const Icon = row.icon;
                const content = (
                  <>
                    <span className="contact-icon"><Icon /></span>
                    <span>
                      <small>{row.label}</small>
                      <span className="contact-value">{row.value}</span>
                    </span>
                  </>
                );
                return row.href ? (
                  <a className="contact-row" href={row.href} key={row.label} target="_blank" rel="noreferrer">
                    {content}
                  </a>
                ) : (
                  <div className="contact-row" key={row.label}>{content}</div>
                );
              })}
            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email address"
                value={form.email}
                onChange={handleChange}
                required
              />
              <textarea
                name="message"
                rows="5"
                placeholder="Tell me about the opportunity"
                value={form.message}
                onChange={handleChange}
                required
              />
              <button type="submit" className="btn-main w-100 justify-content-center">
                Send message <FiSend />
              </button>
              {sent && <p className="form-note">Your email app should open now — hit send there.</p>}
              <a href={`mailto:${profile.email}`} className="contact-email-link">
                <FiMail /> {profile.email}
              </a>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

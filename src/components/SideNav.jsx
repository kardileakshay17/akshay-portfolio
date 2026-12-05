import useScrollSpy from "../hooks/useScrollSpy";

const items = [
  { id: "home", label: "Intro" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Work" },
  { id: "education", label: "Education" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "contact", label: "Contact" },
];
const SECTION_IDS = items.map((item) => item.id);

export default function SideNav() {
  const active = useScrollSpy(SECTION_IDS);

  return (
    <nav className="side-nav" aria-label="Section navigation">
      {items.map((item) => (
        <a
          key={item.id}
          href={`#${item.id}`}
          className={active === item.id ? "active" : ""}
          aria-label={item.label}
        >
          <span className="side-label">{item.label}</span>
          <span className="side-dot" />
        </a>
      ))}
    </nav>
  );
}

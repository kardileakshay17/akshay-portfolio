// Step 4: All your resume content lives in one file.
// Edit the values here and the whole website updates automatically.

// BASE_URL keeps asset paths correct both locally ("/") and on GitHub Pages ("/akshay-portfolio/").
const base = import.meta.env.BASE_URL;

export const profile = {
  brand: "akshay.dev",
  name: "Akshay Shivaji Kardile",
  initials: "AK",
  // Portrait with the cafe background, shown inside the blob avatar.
  photo: `${base}photo-cafe.jpg`,
  availability: "OPEN TO NEW OPPORTUNITIES",
  location: "Pune, India",
  heroTitleTop: "Hi, I'm Akshay. I build",
  heroTitleAccent: "smart, scalable apps.",
  role: "Full Stack Python Developer",
  heroDescription:
    "Python Full Stack Developer with hands-on experience building end-to-end web applications using Django, Django REST Framework, React.js and MySQL. I blend clean UI design with reliable APIs and AI-powered features.",
  aboutTitle: "Turning ideas into reliable full-stack products.",
  aboutParagraphs: [
    "I'm a Computer Science graduate and Full Stack Python Developer with hands-on experience in Django, Django REST Framework, React.js and MySQL. I enjoy building complete products — from responsive interfaces to the REST APIs that power them.",
    "At Anyatam Adhyayan, I developed backend modules with CRUD operations and authentication, optimized RESTful APIs, and integrated React.js frontends with Django services for responsive full-stack applications.",
    "I also work with AI tools — ChatGPT, Claude and Gemini — and integrated the OpenAI API into SmartFinance AI to deliver structured, personalized financial insights. I'm especially interested in ERP-style systems: finance, inventory, master data and role-based access.",
  ],
  stats: [
    { value: "1", label: "Years of experience" },
    { value: "12", label: "Production forms shipped" },
    { value: "Open AI", label: "API Integration" },
    { value: "30%", label: "Faster module development" },
  ],
  email: "kardileakshay17@gmail.com",
  phone: "+91-9112303523",
  linkedin: "https://www.linkedin.com/in/akshay-kardile",
  github: "https://github.com/kardileakshay17",
  resumeFile: `${base}resume.pdf`,
};

// Details shown in the LinkedIn section
export const linkedin = {
  url: "https://www.linkedin.com/in/akshay-kardile",
  headline: "Full Stack Python Developer | Django · DRF · React.js · MySQL",
  summary:
    "I build end-to-end web applications — responsive React interfaces backed by Django REST APIs and MySQL. I'm open to Full Stack and Python Developer roles in Pune or remote, and always happy to connect with teams building useful products.",
  focus: ["Django & DRF", "React.js", "REST APIs", "MySQL", "OpenAI API"],
  highlights: [
    { label: "Role", value: "Full Stack Python Developer" },
    { label: "Experience", value: "1 year · Anyatam Adhyayan" },
    { label: "Location", value: "Pune, India" },
    { label: "Open to", value: "Full Stack / Python roles" },
  ],
};

export const skillGroups = [
  {
    icon: "code",
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 90 },
      { name: "JavaScript (ES6+)", level: 88 },
      { name: "HTML5 / CSS3", level: 90 },
      { name: "Bootstrap 5", level: 85 },
    ],
  },
  {
    icon: "server",
    title: "Backend Development",
    skills: [
      { name: "Python", level: 92 },
      { name: "Django (MVT)", level: 88 },
      { name: "Django REST Framework", level: 85 },
      { name: "REST APIs / CRUD", level: 88 },
    ],
  },
  {
    icon: "database",
    title: "Database & ERP",
    skills: [
      { name: "MySQL / SQLite", level: 85 },
      { name: "Django ORM", level: 84 },
      { name: "Finance & Inventory workflows", level: 80 },
      { name: "Role-based Access Control", level: 82 },
    ],
  },
  {
    icon: "cpu",
    title: "AI & Tools",
    skills: [
      { name: "OpenAI API Integration", level: 82 },
      { name: "Prompt Engineering", level: 80 },
      { name: "Git & GitHub", level: 86 },
      { name: "VS Code / Postman", level: 90 },
    ],
  },
];

export const experience = [
  {
    date: "INTERNSHIP · PUNE",
    role: "Python Developer Intern",
    company: "Anyatam Adhyayan-Education Services Pvt Ltd · Pune, Maharashtra",
    points: [
      "Developed backend modules using Python and Django (MVT), covering CRUD operations and authentication.",
      "Built and optimized RESTful APIs with Django REST Framework (DRF) for smooth client–database data exchange in JSON.",
      "Integrated React.js, JavaScript, HTML5, CSS3 and Bootstrap frontends with Django services for responsive full-stack applications.",
      "Managed MySQL, SQLite and Django ORM queries; used Git/GitHub for version control and collaboration.",
    ],
  },
];

export const projects = [
  {
    number: "01",
    year: "2026",
    title: "SmartFinance AI",
    subtitle: "AI Powered Personal Finance Tracker",
    description:
      "A full-stack finance application that analyzes spending patterns and delivers personalized AI insights.",
    points: [
      "Built with React.js, Django REST Framework, Bootstrap 5, MySQL, Chart.js and the OpenAI API.",
      "Designed prompts and integrated OpenAI through Django REST endpoints for structured spending insights.",
      "Added budget planning with real-time tracking, category limits and automated alerts.",
    ],
    tags: ["React.js", "Django", "OpenAI API", "MySQL"],
    link: "https://github.com/kardileakshay17/SmartFinance-AI",
  },
  {
    number: "02",
    year: "2026",
    title: "Aayafily",
    subtitle: "Musical Instrument Shop",
    description:
      "A full-stack e-commerce application with an ERP-style admin dashboard for products, users and orders.",
    points: [
      "Built with Python, Django, DRF, HTML, CSS, JavaScript and SQLite using the MVT architecture.",
      "Implemented user authentication, product management, CRUD operations and secure database integration.",
      "Designed an admin dashboard for managing products, users and orders with a responsive interface.",
    ],
    tags: ["Python", "Django", "SQLite", "Bootstrap"],
    link: "https://github.com/kardileakshay17/Aayafily-Rhutham-Hub",
  },
  {
    number: "03",
    year: "MORE",
    title: "Open Source & Experiments",
    subtitle: "GitHub Portfolio",
    description:
      "More code, experiments and full-stack projects — explore my repositories and contributions.",
    points: [
      "Python, Django and React.js experiments with clean, reusable patterns.",
      "Practice with REST APIs, authentication and responsive UI components.",
      "Version-controlled and documented on GitHub.",
    ],
    tags: ["GitHub", "Python", "React.js"],
    link: "https://github.com/kardileakshay17",
  },
];

export const education = [
  {
    date: "2025",
    degree: "B.E. Computer Science",
    school: "Kavayitri Bahinabai Chaudhari Maharashtra University, Jalgaon",
    score: "CGPA: 8.5",
  },
  {
    date: "2022",
    degree: "Diploma in Computer Technology",
    school: "Government Polytechnic, Ahilyanagar",
    score: "71.83%",
  },
];

export const certifications = [
  "Full Stack Python Developer — Adhyayan IT Training & Placement, Pune",
];

export const languages = ["Python", "JavaScript", "SQL"];

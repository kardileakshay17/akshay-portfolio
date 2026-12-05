# Akshay Kardile — Portfolio

[![LinkedIn](https://img.shields.io/badge/LinkedIn-Akshay%20Kardile-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/akshay-kardile)
[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-Visit-FFB347?style=for-the-badge&logo=netlify&logoColor=white)](https://akshay-kardile-portfolio.netlify.app)
[![GitHub](https://img.shields.io/badge/GitHub-kardileakshay17-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/kardileakshay17)
[![Email](https://img.shields.io/badge/Email-kardileakshay17%40gmail.com-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:kardileakshay17@gmail.com)

Personal portfolio website for **Akshay Shivaji Kardile**, a Full Stack Python Developer based in Pune, India.
Built with **React 18 + Vite**, **Bootstrap 5** and a **three.js** animated background.

![Akshay Kardile — Portfolio preview](docs/preview.jpg)

## Live demo

| Platform | URL |
| --- | --- |
| **Netlify (primary)** | https://akshay-kardile-portfolio.netlify.app |
| **GitHub Pages** | https://kardileakshay17.github.io/akshay-portfolio/ |

## About the project

A single-page portfolio that presents my experience building end-to-end web
applications with Django, Django REST Framework, React.js and MySQL. The design
uses a dark, animated star-field background, a large organic-blob portrait, and
scroll-based navigation with a right-side dot menu.

### Highlights

- Animated three.js particle/grid background
- Organic blob hero portrait with a soft cafe-toned backdrop
- Stats strip: years of experience, production forms shipped, OpenAI/API work
- Scrollspy navigation (desktop navbar + right-side dot nav)
- Light/dark theme toggle
- Fully responsive layout (mobile, tablet, desktop)
- Resume download and social links
- Contact form that opens the visitor's email app (mailto)

### Sections

- **Hero** — intro, blob portrait, stats, resume download
- **About** — code window + quick stats
- **Skills** — grouped stack including ERP experience
- **Experience** — backend / full-stack work history
- **Work** — selected projects (SmartFinance AI, Aayafily)
- **Education**
- **LinkedIn** — profile summary, role highlights and a connect button
- **Contact** — message form + direct email link

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 |
| Build tool | Vite 6 |
| UI | Bootstrap 5 (`react-bootstrap`) |
| 3D background | three.js |
| Icons | react-icons |
| Styling | Plain CSS |
| Deployment | Netlify + GitHub Pages |

## Project structure

```text
portfolio/
├── public/                 # Static assets (photo, resume, favicon)
├── src/
│   ├── components/         # Navbar, Hero, About, Skills, Experience,
│   │                       # Work, Education, Contact, Footer, SideNav
│   ├── styles/             # Global styles and theme tokens
│   ├── data.js             # All portfolio content in one place
│   ├── App.jsx
│   └── main.jsx
├── netlify.toml            # Netlify build + SPA redirect config
├── index.html
└── package.json
```

## Run locally

```bash
npm install
npm run dev
```

Open the printed local URL (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

The production build is written to `dist/`. Preview it with:

```bash
npm run preview
```

## Deployment

### Netlify

The site is deployed with the Netlify CLI:

```bash
netlify deploy --prod --dir=dist
```

`netlify.toml` configures the build command (`npm run build`), the publish
directory (`dist`) and the single-page-app redirect.

### GitHub Pages

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the project on
every push to `main` and publishes `dist/` to GitHub Pages.

## Editing content

All text, links, stats, skills, experience and project data live in
[`src/data.js`](src/data.js). Update that file to change the content without
touching the components.

## Contact

- **Email:** kardileakshay17@gmail.com
- **LinkedIn:** [akshay-kardile](https://www.linkedin.com/in/akshay-kardile)
- **GitHub:** [kardileakshay17](https://github.com/kardileakshay17)

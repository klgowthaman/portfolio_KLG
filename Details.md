# Portfolio Details — Gowthaman KL

Complete, verbatim extraction of all personal details, content, links, assets, and site metadata from the portfolio repository (`/home/gowthaman/Documents/portfolio_KLG`), organized for rebuilding a new portfolio template.

---

## 1. Basic Info & Branding

- **Full Name**: `Gowthaman KL`
- **Navbar Brand / Logo**: `GK.` (rendered as `GK<span>.</span>` linking to `#`)
- **Navbar Links** (`src/components/Navbar.jsx`):
  - `About` → `#about`
  - `Skills` → `#skills`
  - `Certifications` → `#certifications`
  - `Projects` → `#projects`
  - `Experience` → `#experience`
  - `Contact` → `#contact`
- **Page Section Order** (`src/App.jsx`):
  1. `Navbar`
  2. `Hero` (`#hero`)
  3. `About` (`#about`)
  4. `Skills` (`#skills`)
  5. `Certifications` (`#certifications`)
  6. `Projects` (`#projects`)
  7. `Experience` (`#experience`)
  8. `Education` (`#education`)
  9. `Achievements` (`#achievements`)
  10. `Contact` (`#contact`)
  11. `Footer`
- **Copyright Text** (`src/components/Footer.jsx`):
  - `© {currentYear} Gowthaman KL. Built with React.` (rendered dynamically via `© {new Date().getFullYear()} Gowthaman KL. Built with React.`)

---

## 2. Hero & Bio

### Hero Section (`src/components/Hero.jsx`, `id="hero"`)
- **Availability / Status Badge**: `Open to opportunities`
- **Name Heading**: `Gowthaman KL`
- **Title / Role**: `Aspiring Software Developer`
- **Tagline**: `I build web and AI-based applications to solve real-world problems.`
- **Primary CTA Button**: `View Projects` → `#projects`
- **Secondary CTA Button**: `Download Resume` → `/resume.pdf` (with `download` attribute)

### About Section (`src/components/About.jsx`, `id="about"`)
- **Section Label**: `About Me`
- **Section Heading**: `Who I Am`
- **Bio / About Text**:
  > I'm an Electronics and Communication Engineering student with a deep passion for software development, artificial intelligence, and cloud computing. I love turning ideas into functional products — from AI-powered automation tools to full-stack web applications. I'm always exploring new technologies and building solutions that make a real-world impact.
- **Stats / Metrics**:
  - `5+` — `Projects Built`
  - `2` — `Internships`
  - `4+` — `Events & Hackathons`

---

## 3. Contact & Social Links

- **Section Label**: `Contact` (`src/components/Contact.jsx`, `id="contact"`)
- **Section Heading**: `Get In Touch`
- **Intro Text**: `I'm always open to discussing new opportunities, collaborations, or just a friendly chat about tech.`
- **Email**: `klgowthaman86@gmail.com` (`mailto:klgowthaman86@gmail.com`)
- **Phone**: *(None specified in source files)*
- **Location**: *(None specified in source files)*
- **GitHub**: `https://github.com/klgowthaman` (label: `GitHub`)
- **LinkedIn**: `https://linkedin.com/in/gowthaman-kl` (label: `LinkedIn`)

### Contact Form Handling (`src/components/Contact.jsx`)
- **Backend Endpoint**: None (client-side `mailto:` redirect; no external API/backend)
- **Form Fields**:
  - `name` — Label: `Name` | Type: `text` | Placeholder: `Your name` | `required`
  - `email` — Label: `Email` | Type: `email` | Placeholder: `you@example.com` | `required`
  - `message` — Label: `Message` | Type: `textarea` | Placeholder: `What's on your mind?` | `required`
- **Submit Button Labels**:
  - Default: `Send Message`
  - Submitting state: `Sending...`
  - Submitted state: `Sent!`
- **Success Feedback Message**: `Thank you! Your message has been sent successfully.` (clears after `5000` ms)
- **`mailto:` Behavior**:
  - Recipient: `klgowthaman86@gmail.com`
  - Subject: `Portfolio Message from ${formData.name}`
  - Body:
    ```text
    Name: ${formData.name}
    Email: ${formData.email}

    Message:
    ${formData.message}
    ```

### Footer Links (`src/components/Footer.jsx`)
- `GitHub` (`aria-label="GitHub"`): `https://github.com/klgowthaman`
- `LinkedIn` (`aria-label="LinkedIn"`): `https://linkedin.com/in/gowthaman-kl`
- `Email` (`aria-label="Email"`): `mailto:klgowthaman86@gmail.com`

---

## 4. Resume & Assets

- **Resume File Path Referenced**: `/resume.pdf` (in `src/components/Hero.jsx`)
  - *Note*: `public/resume.pdf` is **not currently present** in the `public/` directory.
- **Favicon Referenced**: `/favicon.svg` (in `index.html`) → present at `public/favicon.svg`
  - SVG design: `viewBox="0 0 100 100"`, rounded dark rectangle (`#0D0D0D`, `rx="16"`) with centered white bold `"G"` (`#FFFFFF`, `Inter, sans-serif`, `font-weight="700"`).
- **Other Files Present in `public/`**:
  - `public/icons.svg` (not referenced in components)
  - `public/images/hero-illustration.png` (not referenced in `Hero.jsx`)
  - `public/images/project-ai-form.png` (not referenced in `Projects.jsx`)
  - `public/images/project-fire-system.png` (not referenced in `Projects.jsx`)
  - `public/images/project-game-learning.png` (not referenced in `Projects.jsx`)
  - `public/images/project-pdf-summarizer.png` (not referenced in `Projects.jsx`)
  - `public/images/project-travel-app.png` (not referenced in `Projects.jsx`)

---

## 5. Skills

Source: `src/components/Skills.jsx` (`id="skills"`)
- **Section Label**: `Skills`
- **Section Heading**: `What I Work With`

| Category | Skills |
| --- | --- |
| **Programming** | `Python`, `JavaScript` |
| **Frontend** | `React.js`, `HTML`, `CSS` |
| **Cloud & Backend** | `AWS EC2`, `S3`, `Lambda` |
| **Tools & Design** | `Eagle`, `Canva`, `Picsart` |

---

## 6. Experience

Source: `src/components/Experience.jsx` (`id="experience"`)
- **Section Label**: `Experience`
- **Section Heading**: `Where I've Worked`
- *Note*: No `location` field is present in `Experience.jsx`.

### 1. Game Development Intern — LetsGameTech
- **Role**: `Game Development Intern`
- **Company**: `LetsGameTech`
- **Date**: `2024`
- **Location**: *(Not specified)*
- **Highlights**:
  - Developed interactive game prototypes using modern game engines
  - Collaborated with a cross-functional team on game design and mechanics
  - Gained hands-on experience in game development lifecycle

### 2. ServiceNow Online Internship — ServiceNow
- **Role**: `ServiceNow Online Internship`
- **Company**: `ServiceNow`
- **Date**: `8 weeks`
- **Location**: *(Not specified)*
- **Highlights**:
  - Completed structured online training on ServiceNow platform
  - Learned IT service management (ITSM) workflows and automation
  - Built hands-on projects demonstrating platform capabilities

---

## 7. Education

Source: `src/components/Education.jsx` (`id="education"`)
- **Section Label**: `Education`
- **Section Heading**: `Academic Background`

### 1. B.E. Electronics and Communication Engineering
- **Degree**: `B.E. Electronics and Communication Engineering`
- **Institution**: `SNS College of Engineering, Coimbatore`
- **Dates & Meta**: `2023 – 2027 · CGPA: 7.14`

---

## 8. Projects

Source: `src/components/Projects.jsx` (`id="projects"`)
- **Section Label**: `Projects`
- **Section Heading**: `What I've Built`
- **Subtitle**: `A selection of projects showcasing my skills in AI, web development, and embedded systems.`
- *Note*: `Projects.jsx` renders vector icons from `react-icons/fi` (`FiFileText`, `FiGlobe`, `FiMap`, `FiCloud`, `FiCpu`, `FiPlay`) and does not define image paths or live demo URLs (`live`) on any project object. Action button labels are `View Code` (when `github` is defined) and `Live Demo` (when `live` is defined).

### Project 01 — PDF Summarizer
- **Title**: `PDF Summarizer`
- **Description**: `An intelligent tool that extracts content from PDF documents and generates concise summaries, significantly reducing manual reading effort.`
- **Tech Stack**: `Python`, `NLP`, `React`, `Flask`
- **GitHub URL**: `https://github.com/klgowthaman/summarizer`
- **Live URL**: *(None)*
- **Image Path**: *(None referenced in component; `public/images/project-pdf-summarizer.png` exists in `public/images/`)*

### Project 02 — Traveling Agent Web App
- **Title**: `Traveling Agent Web App`
- **Description**: `A dynamic travel planning platform built with React, helping users discover destinations, plan itineraries, and book trips with an intuitive UI.`
- **Tech Stack**: `React.js`, `JavaScript`, `CSS`, `API`
- **GitHub URL**: `https://github.com/klgowthaman/web-for-travel-`
- **Live URL**: *(None)*
- **Image Path**: *(None referenced in component; `public/images/project-travel-app.png` exists in `public/images/`)*

### Project 03 — AI-Based Urban Planning System
- **Title**: `AI-Based Urban Planning System`
- **Description**: `Built an intelligent urban planning system using the Google Gemini API. The application generates planning solutions based on user-input conditions, simulating real-world city planning and infrastructure decision-making. Focused on AI-driven automation and dynamic response generation.`
- **Tech Stack**: `JavaScript`, `React`, `Google Gemini API`, `Prompt-based AI`
- **GitHub URL**: `https://github.com/klgowthaman/urban-AI`
- **Live URL**: *(None)*
- **Image Path**: *(None)*

### Project 04 — Weather Web Application
- **Title**: `Weather Web Application`
- **Description**: `Developed a responsive weather forecasting web application using the OpenWeather API. The application allows users to search for any location and view real-time weather data including temperature, humidity, and weather conditions. Designed with a clean UI for smooth user experience and quick access to information.`
- **Tech Stack**: `JavaScript`, `React`, `OpenWeather API`, `HTML`, `CSS`
- **GitHub URL**: `https://github.com/klgowthaman/WeatherWise`
- **Live URL**: *(None)*
- **Image Path**: *(None)*

### Project 05 — AI Form Filling System
- **Title**: `AI Form Filling System`
- **Description**: `Extracts structured data from ID cards and documents using AI, then automatically fills digital forms — eliminating manual entry and boosting efficiency.`
- **Tech Stack**: `Python`, `AI/ML`, `OCR`, `Automation`
- **GitHub URL**: *(None)*
- **Live URL**: *(None)*
- **Image Path**: *(None referenced in component; `public/images/project-ai-form.png` exists in `public/images/`)*

### Project 06 — Game-Based Learning Platform
- **Title**: `Game-Based Learning Platform`
- **Description**: `An interactive educational platform that uses game mechanics to make learning engaging and effective for students.`
- **Tech Stack**: `JavaScript`, `Game Design`, `React`
- **GitHub URL**: *(None)*
- **Live URL**: *(None)*
- **Image Path**: *(None referenced in component; `public/images/project-game-learning.png` exists in `public/images/`)*

---

## 9. Certifications

Source: `src/components/Certifications.jsx` (`id="certifications"`)
- **Section Label**: `Certifications`
- **Section Heading**: `Licenses & Certifications`
- *Note*: No separate `issuer` or `date` fields exist in `Certifications.jsx`.

1. **Microsoft Azure AI Fundamentals**
   - **Description**: `Covers basic AI concepts and Azure AI services`
   - **Credential URL**: `https://www.credly.com/badges/0ff80fc4-7372-4264-99f9-0611c08d8c20/linked_in_profile`

2. **Snowflake – SnowPro Associate**
   - **Description**: `Focused on cloud data platform and data warehousing`
   - **Credential URL**: `https://achieve.snowflake.com/2fe99bc3-302b-4ae7-ac6a-7e4551b6ac0a#acc.iRlEjbGp`

3. **Salesforce Certified Agentforce Specialist**
   - **Description**: `Certified in Salesforce Agentforce tools, automation workflows, and CRM-based solutions.`
   - **Credential URL**: `https://trailhead.salesforce.com/fr/credentials/certification-detail-print/?searchString=IcRjODC03kMajLa122oUyNrF7MMZ2ji+X7KaT4lQqzaam7j+Ped6+4D+cGxNcbsN`

4. **AWS AI Practitioner Challenge – Udacity**
   - **Description**: `Completed training on AWS AI fundamentals and cloud-based AI services.`
   - **Credential URL**: `https://www.udacity.com/certificate/e/7bcdda5e-325d-11f1-8f04-8b0570844553`

5. **PCB Design – Pebbles Electronics**
   - **Description**: `Hands-on experience in PCB design tools and techniques`
   - **Credential URL**: *(None)*

6. **Ethical Hacking – SNS Square Workshop**
   - **Description**: `Introduction to cybersecurity concepts and ethical hacking`
   - **Credential URL**: *(None)*

---

## 10. Achievements & Events

Source: `src/components/Achievements.jsx` (`id="achievements"`)
- **Section Label**: `Achievements & Events`
- **Section Heading**: `Milestones`
- *Note*: Each item in `Achievements.jsx` has only `title` and `subtitle` (no separate `description` field).

1. **Tamil Nadu Startup Card** — `State Government Initiative`
2. **Smart India Hackathon** — `SIH National Level`
3. **KPR App Pitching Event** — `App Innovation Pitch`
4. **Arthasathra Event** — `SNS College of Engineering`

---

## 11. Site Metadata

### HTML Head (`index.html`)
- **`html[lang]`**: `en`
- **`<meta charset>`**: `UTF-8`
- **`<link rel="icon">`**: `type="image/svg+xml"`, `href="/favicon.svg"`
- **`<meta name="viewport">`**: `width=device-width, initial-scale=1.0`
- **`<title>`**: `Gowthaman KL — Portfolio`
- **`<meta name="description">`**: `Gowthaman KL — Aspiring Software Developer. Building web and AI-based applications to solve real-world problems.`
- **`<meta name="keywords">`**: `Gowthaman KL, portfolio, software developer, React, AI, web development`
- **`<meta name="author">`**: `Gowthaman KL`
- **`<meta property="og:title">`**: `Gowthaman KL — Portfolio`
- **`<meta property="og:description">`**: `Aspiring Software Developer building web and AI-based applications.`
- **`<meta property="og:type">`**: `website`
- **Entry Script**: `<script type="module" src="/src/main.jsx"></script>`

### Project & Package Metadata (`package.json`, `src/main.jsx`, `README.md`)
- **`package.json` `name`**: `my-protfolio`
- **`package.json` `version`**: `0.0.0`
- **`package.json` `type`**: `module`
- **Dependencies**: `react` (`^19.2.5`), `react-dom` (`^19.2.5`), `react-icons` (`^5.6.0`), `react-intersection-observer` (`^10.0.3`)
- **Dev Dependencies**: `@eslint/js` (`^10.0.1`), `@types/react` (`^19.2.14`), `@types/react-dom` (`^19.2.3`), `@vitejs/plugin-react` (`^6.0.1`), `eslint` (`^10.2.1`), `eslint-plugin-react-hooks` (`^7.1.1`), `eslint-plugin-react-refresh` (`^0.5.2`), `globals` (`^17.5.0`), `vite` (`^8.0.10`)
- **Entry Point (`src/main.jsx`)**: Renders `<StrictMode><App /></StrictMode>` into `#root` and imports `./index.css`.
- **`README.md`**: Default React + Vite template README (contains no personal details).

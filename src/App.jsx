
import { useEffect, useState } from "react";
import "./styles.css";

const roles = [
  "Full Stack Developer",
  "React Developer",
  "Software Developer"
];

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Contact", "contact"]
];

const skillGroups = [
  { title: "Programming Languages", tech: ["Java", "JavaScript"] },
  { title: "Frontend Development", tech: ["HTML", "CSS", "React.js"] },
  { title: "Backend Development", tech: ["Node.js", "Express.js", "REST APIs"] },
  { title: "Databases & Tools", tech: ["MongoDB", "MySQL", "Git", "GitHub"] },
  { title: "Core Concepts", tech: ["Data Structures", "OOP"] }
];

const projects = [
  {
    number: "01",
    name: "FitFinder",
    type: "MERN STACK APPLICATION",
    description:
      "A full-stack fitness application featuring workout management, personalized fitness tracking and an AI-powered chatbot.",
    features: [
      "Developed 15+ REST APIs for fitness tracking and user management.",
      "Implemented JWT authentication and protected routes.",
      "Integrated an AI chatbot using Groq API.",
      "Created a responsive React frontend."
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Groq API"]
  },
  {
    number: "02",
    name: "WanderLust",
    type: "MERN STACK | AIRBNB CLONE",
    description:
      "An Airbnb-inspired property listing platform for discovering accommodations and managing property listings.",
    features: [
      "Developed 10+ REST APIs for listings and bookings.",
      "Implemented complete CRUD operations.",
      "Created dynamic search and filtering functionality.",
      "Managed application data using MongoDB and Mongoose."
    ],
    tech: ["MongoDB", "Express.js", "Node.js", "JavaScript", "Mongoose"]
  }
];

const achievements = [
  {
    title: "1st Prize",
    subtitle: "BrahmaX 1.0",
    description: "Winner of the National Level Hackathon BrahmaX 1.0."
  },
  {
    title: "HackCrux",
    subtitle: "National Level Hackathon",
    description: "Participation in HackCrux organized by LNMIT Jaipur and SIH."
  },
  {
    title: "300+",
    subtitle: "LeetCode Problems",
    description: "Solved more than 300 coding problems on LeetCode."
  }
];

export default function App() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex(prev => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="portfolio">

      <style>{`

        :root {
          --bg: #0c1726;
          --green: #21b99b;
          --green2: #36d3ae;
          --white: #f4f8fa;
          --muted: #9baab9;
          --glass: rgba(255,255,255,.055);
          --border: rgba(255,255,255,.12);
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 100px;
        }

        body {
          background: var(--bg);
          color: var(--white);
          font-family: Inter, "Segoe UI", Arial, sans-serif;
        }

        a {
          text-decoration: none;
          color: inherit;
        }

        button {
          font: inherit;
        }

        .portfolio {
          min-height: 100vh;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 0% 10%, rgba(21,185,155,.12), transparent 35%),
            radial-gradient(ellipse at 100% 75%, rgba(21,185,155,.08), transparent 32%),
            linear-gradient(120deg,#0d202a,#0c1726 55%,#10232d);
        }

        .container {
          width: min(1180px, calc(100% - 60px));
          margin: auto;
        }

        /* HEADER */

        .header {
          position: sticky;
          top: 0;
          z-index: 100;
          padding: 12px 30px;
          background: rgba(12,23,38,.75);
          backdrop-filter: blur(22px);
          border-bottom: 1px solid rgba(255,255,255,.045);
        }

        .navbar {
          max-width: 1280px;
          height: 62px;
          margin: auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 20px;
          font-weight: 850;
          letter-spacing: -.5px;
        }

        .logo-icon {
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          color: var(--green2);
          font-size: 18px;
          border-radius: 13px;
          background: rgba(33,185,155,.13);
          border: 1px solid rgba(33,185,155,.2);
          box-shadow: 0 0 25px rgba(33,185,155,.1);
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 32px;
        }

        .nav-links a {
          color: #aab8c6;
          font-size: 13px;
          font-weight: 550;
          transition: .3s;
        }

        .nav-links a:hover {
          color: var(--green2);
        }

        .nav-links .nav-cta {
          padding: 13px 23px;
          border-radius: 30px;
          background: var(--green);
          color: #06251f;
          font-weight: 800;
          box-shadow: 0 5px 25px rgba(33,185,155,.22);
        }

        .nav-links .nav-cta:hover {
          background: var(--green2);
          transform: translateY(-2px);
          color: #06251f;
        }

        .menu-toggle {
          display: none;
          background: var(--glass);
          border: 1px solid var(--border);
          color: white;
          padding: 9px 13px;
          border-radius: 9px;
          cursor: pointer;
        }

        /* HERO */

        .hero {
          min-height: 700px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 65px;
          padding-top: 65px;
          padding-bottom: 75px;
        }

        .hero-content {
          animation: appear .8s ease both;
        }

        .availability {
          display: inline-flex;
          align-items: center;
          padding: 10px 19px;
          margin-bottom: 28px;
          border-radius: 30px;
          color: var(--green2);
          background: rgba(33,185,155,.10);
          border: 1px solid rgba(33,185,155,.18);
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .availability-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          margin-right: 10px;
          background: var(--green2);
          box-shadow: 0 0 10px var(--green2);
        }

        .hero h1 {
          font-size: clamp(40px,4.5vw,62px);
          line-height: 1.2;
          letter-spacing: -2px;
          font-weight: 850;
          margin-bottom: 23px;
          overflow-wrap: normal;
        }

        .hero h1 .highlight {
          color: var(--green);
          font-style: normal;
          white-space: nowrap;
        }

        .hero-role {
          color: var(--green2);
          font-size: 23px;
          font-weight: 700;
          min-height: 34px;
          margin-bottom: 19px;
        }

        .role-change {
          display: inline-block;
          animation: roleChange .35s ease;
        }

        .hero-description {
          color: var(--muted);
          font-size: 16px;
          line-height: 1.9;
          max-width: 570px;
        }

        .hero-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 15px;
          margin-top: 32px;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 25px;
          border-radius: 30px;
          font-size: 14px;
          font-weight: 750;
          transition: .3s;
        }

        .btn-primary {
          color: #06251f;
          background: var(--green);
          box-shadow: 0 8px 25px rgba(33,185,155,.18);
        }

        .btn-primary:hover {
          background: var(--green2);
          transform: translateY(-4px);
          box-shadow: 0 12px 30px rgba(33,185,155,.28);
        }

        .btn-outline {
          color: var(--green2);
          border: 1px solid rgba(33,185,155,.5);
          background: rgba(33,185,155,.025);
        }

        .btn-outline:hover {
          background: rgba(33,185,155,.12);
          transform: translateY(-4px);
        }

        .social-links {
          display: flex;
          gap: 23px;
          margin-top: 43px;
        }

        .social-links a {
          color: #a7b8c7;
          font-size: 13px;
          transition: .3s;
        }

        .social-links a:hover {
          color: var(--green2);
          transform: translateY(-3px);
        }

        /* PROFILE IMAGE */

        .hero-visual {
          position: relative;
          animation: appear .9s .15s ease both;
        }

        .image-frame {
          position: relative;
          height: 480px;
          padding: 15px;
          border-radius: 30px;
          background: rgba(255,255,255,.07);
          border: 1px solid rgba(255,255,255,.18);
          box-shadow: 0 25px 80px rgba(0,0,0,.3);
          backdrop-filter: blur(20px);
        }

        .image-frame::before {
          content: "";
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(135deg,rgba(33,185,155,.3),transparent 55%);
          pointer-events: none;
        }

        .image-inner {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
          border-radius: 22px;
          background: #152633;
        }

        .image-inner img {
          width: 100%;
          height: 100%;
          display: block;
          object-fit: cover;
          object-position: center 20%;
          transition: transform .7s;
        }

        .image-frame:hover img {
          transform: scale(1.035);
        }

        .floating-card {
          position: absolute;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 15px 18px;
          background: rgba(230,241,238,.9);
          color: #263c3c;
          border: 1px solid rgba(255,255,255,.55);
          border-radius: 16px;
          backdrop-filter: blur(18px);
          box-shadow: 0 10px 35px rgba(0,0,0,.18);
        }

        .floating-card.top {
          top: 35px;
          left: -20px;
        }

        .floating-card.bottom {
          bottom: 28px;
          right: -18px;
        }

        .floating-icon {
          width: 38px;
          height: 38px;
          display: grid;
          place-items: center;
          border-radius: 10px;
          background: rgba(33,185,155,.16);
          color: #139c81;
          font-size: 19px;
        }

        .floating-card strong {
          display: block;
          font-size: 11px;
          margin-bottom: 4px;
        }

        .floating-card span {
          display: block;
          font-size: 12px;
          color: #5b6c6b;
        }

        /* SECTIONS */

        .section {
          padding: 100px 0;
          border-top: 1px solid rgba(255,255,255,.055);
        }

        .section-heading {
          margin-bottom: 45px;
        }

        .section-label {
          color: var(--green2);
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 14px;
        }

        .section-heading h2 {
          font-size: clamp(32px,4vw,46px);
          letter-spacing: -1.5px;
        }

        .section-heading p {
          max-width: 570px;
          margin-top: 14px;
          color: var(--muted);
          line-height: 1.8;
          font-size: 14px;
        }

        /* ABOUT */

        .about-grid {
          display: grid;
          grid-template-columns: 1.2fr .8fr;
          gap: 24px;
        }

        .glass-card {
          padding: 30px;
          background: rgba(255,255,255,.045);
          border: 1px solid var(--border);
          border-radius: 20px;
          backdrop-filter: blur(15px);
          transition: .3s;
        }

        .glass-card:hover {
          border-color: rgba(33,185,155,.35);
          transform: translateY(-5px);
        }

        .about-text {
          color: var(--muted);
          font-size: 15px;
          line-height: 2;
        }

        .about-text strong {
          color: white;
        }

        .about-card h3 {
          color: var(--green2);
          font-size: 19px;
          margin-bottom: 15px;
        }

        .about-card p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
        }

        /* SKILLS */

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 18px;
        }

        .skill-card {
          padding: 27px;
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 17px;
          transition: .3s;
        }

        .skill-card:hover {
          transform: translateY(-6px);
          border-color: rgba(33,185,155,.45);
          background: rgba(33,185,155,.055);
        }

        .skill-number {
          color: var(--green);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .skill-card h3 {
          font-size: 17px;
          margin-bottom: 19px;
        }

        .tags {
          display: flex;
          flex-wrap: wrap;
          gap: 9px;
        }

        .tag {
          padding: 8px 12px;
          border-radius: 8px;
          background: rgba(33,185,155,.09);
          border: 1px solid rgba(33,185,155,.14);
          color: #b8e8dc;
          font-size: 11px;
          font-weight: 600;
        }

        /* PROJECTS */

        .projects-list {
          display: grid;
          gap: 24px;
        }

        .project-card {
          position: relative;
          padding: 35px;
          overflow: hidden;
          border-radius: 21px;
          background: linear-gradient(135deg,rgba(255,255,255,.065),rgba(255,255,255,.025));
          border: 1px solid var(--border);
          transition: .35s;
        }

        .project-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(var(--green),transparent);
        }

        .project-card:hover {
          transform: translateY(-5px);
          border-color: rgba(33,185,155,.4);
          box-shadow: 0 20px 50px rgba(0,0,0,.2);
        }

        .project-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }

        .project-type {
          color: var(--green2);
          font-size: 10px;
          letter-spacing: 1.8px;
          font-weight: 800;
        }

        .project-number {
          font-size: 37px;
          font-weight: 900;
          color: rgba(33,185,155,.35);
        }

        .project-card h3 {
          font-size: 27px;
          margin-bottom: 14px;
        }

        .project-description {
          max-width: 800px;
          color: var(--muted);
          line-height: 1.9;
          font-size: 14px;
          margin-bottom: 20px;
        }

        .project-features {
          padding-left: 20px;
          color: var(--muted);
          line-height: 2.1;
          font-size: 13px;
          margin-bottom: 25px;
        }

        /* EDUCATION */

        .education-card {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 25px;
        }

        .education-card h3 {
          font-size: 20px;
          margin-bottom: 12px;
        }

        .education-card p {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.9;
        }

        .education-year {
          color: var(--green2);
          font-weight: 800;
          line-height: 1.8;
          white-space: nowrap;
        }

        /* ACHIEVEMENTS */

        .achievement-grid {
          display: grid;
          grid-template-columns: repeat(3,1fr);
          gap: 19px;
        }

        .achievement-card {
          padding: 30px;
          background: var(--glass);
          border: 1px solid var(--border);
          border-radius: 18px;
          transition: .3s;
        }

        .achievement-card:hover {
          transform: translateY(-6px);
          border-color: rgba(33,185,155,.4);
        }

        .achievement-number {
          color: var(--green);
          font-size: 12px;
          font-weight: 800;
          margin-bottom: 25px;
        }

        .achievement-card h3 {
          color: var(--green2);
          font-size: 26px;
          margin-bottom: 8px;
        }

        .achievement-card strong {
          display: block;
          font-size: 13px;
          margin-bottom: 13px;
        }

        .achievement-card p {
          color: var(--muted);
          font-size: 13px;
          line-height: 1.8;
        }

        /* CONTACT */

        .contact-box {
          padding: 45px;
          background: linear-gradient(120deg,rgba(33,185,155,.13),rgba(255,255,255,.035));
          border: 1px solid rgba(33,185,155,.25);
          border-radius: 23px;
          position: relative;
          overflow: hidden;
        }

        .contact-box h3 {
          font-size: 30px;
          margin-bottom: 15px;
        }

        .contact-box p {
          color: var(--muted);
          line-height: 1.9;
          max-width: 600px;
          font-size: 14px;
        }

        .contact-details {
          display: flex;
          flex-wrap: wrap;
          gap: 25px;
          margin: 25px 0;
        }

        .contact-details a {
          color: var(--green2);
          font-size: 14px;
        }

        /* FOOTER */

        footer {
          padding: 28px;
          text-align: center;
          color: var(--muted);
          font-size: 12px;
          border-top: 1px solid var(--border);
        }

        /* ANIMATIONS */

        @keyframes appear {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes roleChange {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* RESPONSIVE */

        @media(max-width:950px) {
          .hero {
            gap: 35px;
          }

          .image-frame {
            height: 410px;
          }

          .nav-links {
            gap: 18px;
          }

          .skills-grid {
            grid-template-columns: repeat(2,1fr);
          }
        }

        @media(max-width:700px) {
          .container {
            width: calc(100% - 36px);
          }

          .header {
            padding: 9px 15px;
          }

          .navbar {
            height: 58px;
          }

          .menu-toggle {
            display: block;
          }

          .nav-links {
            display: none;
            position: absolute;
            top: 72px;
            left: 15px;
            right: 15px;
            padding: 23px;
            background: #102431;
            border: 1px solid var(--border);
            border-radius: 15px;
            flex-direction: column;
            align-items: stretch;
            gap: 23px;
          }

          .nav-links.open {
            display: flex;
          }

          .nav-links .nav-cta {
            text-align: center;
          }

          .hero {
            grid-template-columns: 1fr;
            text-align: center;
            padding-top: 65px;
            gap: 50px;
          }

          .hero h1 {
            font-size: clamp(38px,8vw,55px);
            letter-spacing: -1.5px;
          }

          .hero h1 .highlight {
            white-space: normal;
          }

          .hero-description {
            margin: auto;
          }

          .hero-buttons,
          .social-links {
            justify-content: center;
          }

          .hero-role {
            font-size: 20px;
          }

          .image-frame {
            max-width: 390px;
            width: 100%;
            height: 410px;
            margin: auto;
          }

          .floating-card.top {
            left: -5px;
          }

          .floating-card.bottom {
            right: -5px;
          }

          .about-grid {
            grid-template-columns: 1fr;
          }

          .skills-grid,
          .achievement-grid {
            grid-template-columns: 1fr;
          }

          .education-card {
            align-items: flex-start;
            flex-direction: column;
          }

          .section {
            padding: 75px 0;
          }

          .contact-box {
            padding: 28px;
          }
        }

        @media(max-width:420px) {
          .hero h1 {
            font-size: 37px;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }

          .image-frame {
            height: 360px;
          }

          .project-card {
            padding: 25px;
          }

          .contact-details {
            flex-direction: column;
            gap: 15px;
          }
        }

        @media(prefers-reduced-motion:reduce) {
          *, *::before, *::after {
            animation-duration: .01ms !important;
            transition-duration: .01ms !important;
          }
        }

      `}</style>

      {/* HEADER */}

      <header className="header">
        <nav className="navbar">

          <a href="#home" className="logo">
            <span className="logo-icon">{"</>"}</span>
            AMAN
          </a>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? "✕" : "☰"}
          </button>

          <div className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map(([label, id]) => (
              <a
                href={`#${id}`}
                key={id}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}

            <a
              href="#contact"
              className="nav-cta"
              onClick={() => setMenuOpen(false)}
            >
              Get in Touch
            </a>
          </div>

        </nav>
      </header>

      <main>

        {/* HERO SECTION */}

        <section className="hero container" id="home">

          <div className="hero-content">

            

            <h1>
              Hi, I'm
              <br />
              <span className="highlight">
                Aman Vishwakarma
              </span>
            </h1>

            <div className="hero-role">
              <span className="role-change" key={roleIndex}>
                {roles[roleIndex]}
              </span>
            </div>

            <p className="hero-description">
              Full-stack developer skilled in MERN stack, REST APIs,
              and Data Structures & Algorithms, with experience
              building scalable web applications and systems.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="btn btn-primary">
                View My Work <span>›</span>
              </a>

              <a
                href="/Aman_Vishwakarma_Resume.pdf"
                download
                className="btn btn-outline"
              >
                Download CV
              </a>

            </div>

            <div className="social-links">
              <a href="https://www.linkedin.com/in/aman-vishwakarma-320794321/" target="_blank" rel="noreferrer">
                <b>GitHub ↗</b>
              </a>

              <a href="https://linkedin.com/aman-102004" target="_blank" rel="noreferrer">
                <b>LinkedIn ↗</b>
              </a>

              <a href="https://leetcode.com/amann_06" target="_blank" rel="noreferrer">
                <b>LeetCode ↗</b>
              </a>
            </div>

          </div>

          <div className="hero-visual">

            <div className="image-frame">
              <div className="image-inner">
                <img
                  src="/profile.webp"
                  alt="Aman Vishwakarma"
                />
              </div>
            </div>

            
            

          </div>

        </section>

        {/* ABOUT */}

        <section className="section" id="about">
          <div className="container">

            <div className="section-heading">
              <div className="section-label">01 — ABOUT ME</div>
              <h2>Get to Know Me</h2>
              <p>
                A little about my background and interests in software development.
              </p>
            </div>

            <div className="about-grid">

              <div className="glass-card">
                <p className="about-text">
                  I'm <strong>Aman Vishwakarma</strong>, a B.Tech
                  Computer Science Engineering student at Baderia
                  Global Institute of Engineering and Management,
                  affiliated with RGPV. I enjoy building practical
                  applications, developing backend systems and
                  continuously improving my programming skills.
                </p>
              </div>

              <div className="glass-card about-card">
                <h3>My Development Focus</h3>
                <p>
                  Full-stack web development, React applications,
                  REST API development, database management and
                  data structures.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section className="section" id="skills">
          <div className="container">

            <div className="section-heading">
              <div className="section-label">02 — MY EXPERTISE</div>
              <h2>Technologies I Work With</h2>
              <p>
                My technical toolkit for building modern web applications.
              </p>
            </div>

            <div className="skills-grid">

              {skillGroups.map((group, index) => (
                <div className="skill-card" key={group.title}>
                  <div className="skill-number">
                    0{index + 1}
                  </div>

                  <h3>{group.title}</h3>

                  <div className="tags">
                    {group.tech.map(item => (
                      <span className="tag" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}

            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section" id="projects">
          <div className="container">

            <div className="section-heading">
              <div className="section-label">03 — SELECTED WORK</div>
              <h2>Projects I've Built</h2>
              <p>
                Practical applications demonstrating my full-stack development skills.
              </p>
            </div>

            <div className="projects-list">

              {projects.map(project => (
                <article className="project-card" key={project.name}>

                  <div className="project-top">
                    <span className="project-type">
                      {project.type}
                    </span>

                    <span className="project-number">
                      {project.number}
                    </span>
                  </div>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <ul className="project-features">
                    {project.features.map(feature => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>

                  <div className="tags">
                    {project.tech.map(tech => (
                      <span className="tag" key={tech}>
                        {tech}
                      </span>
                    ))}
                  </div>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* EDUCATION */}

        <section className="section" id="education">
          <div className="container">

            <div className="section-heading">
              <div className="section-label">04 — EDUCATION</div>
              <h2>Academic Background</h2>
            </div>

            <div className="glass-card education-card">

              <div>
                <h3>B.Tech — Computer Science Engineering</h3>

                <p>
                  Baderia Global Institute of Engineering and
                  Management (RGPV Affiliated)
                </p>

                <p style={{ marginTop: 15 }}>
                  Class 12 — CBSE: 91% (2022)
                  <br />
                  Class 10 — CBSE: 88.2% (2020)
                </p>
              </div>

              <div className="education-year">
                2023 – Present
                <br />
                CGPA: 7.88
              </div>

            </div>
          </div>
        </section>

        {/* ACHIEVEMENTS */}

        <section className="section" id="achievements">
          <div className="container">

            <div className="section-heading">
              <div className="section-label">05 — ACHIEVEMENTS</div>
              <h2>Milestones & Recognition</h2>
            </div>

            <div className="achievement-grid">

              {achievements.map((item, index) => (
                <div className="achievement-card" key={item.title}>

                  <div className="achievement-number">
                    0{index + 1}
                  </div>

                  <h3>{item.title}</h3>

                  <strong>{item.subtitle}</strong>

                  <p>{item.description}</p>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="section" id="contact">
          <div className="container">

            <div className="section-heading">
              <div className="section-label">06 — CONTACT</div>
              <h2>Let's Connect</h2>
            </div>

            <div className="contact-box">

              <h3>Have an opportunity in mind?</h3>

              <p>
                I'm open to professional opportunities, collaborations
                and conversations about software development.
                Feel free to get in touch.
              </p>

              <div className="contact-details">

                <a href="mailto:amanvish7870@gmail.com">
                  ✉ amanvish7870@gmail.com
                </a>

                <a href="tel:+917000349912">
                  ☎ +91 7000349912
                </a>

              </div>

              <a
                href="mailto:amanvish7870@gmail.com"
                className="btn btn-primary"
              >
                Get in Touch ↗
              </a>

            </div>
          </div>
        </section>

      </main>

      <footer>
        © {new Date().getFullYear()} Aman Vishwakarma. Built with React.
      </footer>

    </div>
  );
}

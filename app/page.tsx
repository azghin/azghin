import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Code2, Terminal, Layers3, Sparkles } from "lucide-react";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";
import { Reveal } from "@/components/reveal";
import mascot from "../mascot.png";

const projects = [
  {
    number: "01",
    name: "Hackhub — Algorithmics Tanger",
    type: "FULL-STACK · HACKATHON PLATFORM",
    description: "A hackathon platform for hosting competitions at the Algorithmics Tanger school.",
    stack: ["NestJS", "Next.js", "PostgreSQL"],
    status: "LIVE",
    href: "https://hackhub.algorithmicstanger.ma/",
  },
  {
    number: "02",
    name: "Nova Vet",
    type: "WEBSITE · HEADLESS CMS",
    description: "A veterinary website powered by Directus as a headless CMS and Next.js for the frontend.",
    stack: ["Directus", "Next.js"],
    status: "LIVE",
    href: "https://www.novavetfamily.com/",
  },
  {
    number: "03",
    name: "Basketball League Analytics",
    type: "DATA PLATFORM · PERSONAL PROJECT",
    description: "A platform concept for digitising basketball league data: teams, players, fixtures, game events and statistics.",
    stack: ["FastAPI", "PostgreSQL", "SQLAlchemy", "Python"],
    status: "IN DEVELOPMENT",
    href: "https://github.com/azghin/Basket_back",
  },
  {
    number: "04",
    name: "Employee Portal",
    type: "FULL-STACK · INTERNSHIP",
    description: "Contributed to an employee portal by working on the transition from server-rendered pages toward a REST API-driven architecture.",
    stack: ["Laravel", "REST API", "Frontend" ,"Vue.js"],
    status: "INTERNSHIP",
    href: "https://github.com/azghin/Employee_Portal",
  },
];

const stack = ["Python", "JavaScript", "TypeScript", "PHP", "FastAPI", "Laravel", "React", "Next.js", "PostgreSQL", "Git", "Docker"];

export default function Home() {
  return (
    <main>
      <div className="site-shell">
        <header className="topbar">
          <a className="brand" href="#home" aria-label="Azghin home">
            <span className="brand-mark"><Image src={mascot} alt="" /></span>
            <span className="brand-name">AZGHIN<span>.DEV</span></span>
          </a>
          <nav className="nav-links" aria-label="Main navigation">
            <a href="#work">WORK</a>
            <a href="#about">ABOUT</a>
            <a href="#stack">STACK</a>
            <a href="#contact">CONTACT</a>
          </nav>
          <ThemeToggle />
        </header>

        <section className="hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> MOROCCO</div>
            <h1>HELLO, I&apos;M<br /><span className="accent-text">AZGHIN.</span></h1>
            <p className="hero-lede">I build useful digital things, from thoughtful backends to clean, intuitive interfaces.</p>
            <div className="hero-actions">
              <a className="pixel-button primary-button" href="#work">EXPLORE MY WORK <ArrowUpRight size={15} /></a>
              <a className="text-link" href="#contact">LET&apos;S TALK <span>↗</span></a>
            </div>
            <div className="hero-footnote"><span className="tiny-square" /> CURRENTLY OPEN TO THE RIGHT OPPORTUNITY</div>
          </div>

          <div className="pixel-scene" aria-label="Decorative pixel art illustration">
            <div className="scene-label">FIG. 001 — THE BUILDER</div>
            <div className="pixel-window">
              <div className="window-bar"><span /><span /><span /><b>azghin.exe</b></div>
              <div className="window-content">
                <div className="pixel-sun" />
                <div className="pixel-cloud cloud-one" />
                <div className="pixel-cloud cloud-two" />
                <div className="pixel-hill hill-back" />
                <div className="pixel-hill hill-front" />
                <div className="pixel-person"><i /><b /><em /></div>
                <div className="scene-caption">BUILD / LEARN / REPEAT_</div>
              </div>
            </div>
            <div className="scene-coordinate">34°01&apos; N&nbsp; 6°50&apos; W</div>
            <div className="pixel-cross cross-one">+</div><div className="pixel-cross cross-two">+</div>
          </div>
          <a className="scroll-cue" href="#about"><span className="scroll-line" /> SCROLL TO EXPLORE <ArrowDown size={13} /></a>
        </section>

        <section className="intro-strip">
          <span>CURIOUS BY DEFAULT</span><span className="strip-star">✳</span><span>BUILT WITH PURPOSE</span><span className="strip-star">✳</span><span>ALWAYS ITERATING</span>
        </section>

        <section className="section about-section" id="about">
          <Reveal>
            <div className="section-kicker">01 / A LITTLE ABOUT ME</div>
            <div className="about-grid">
              <h2>CODE WITH<br /><span className="accent-text">INTENTION.</span></h2>
              <div className="about-copy">
                <p className="large-copy">I&apos;m a software engineer interested in building reliable products and making complex things feel simple.</p>
                <p>I enjoy moving between backend architecture, APIs, data and the user-facing details that make software pleasant to use. I care about clear structure, practical problem-solving and learning by building.</p>
                <a className="inline-link" href="#contact">A BIT MORE? GET IN TOUCH <ArrowUpRight size={14} /></a>
              </div>
            </div>
          </Reveal>
        </section>

        <section className="section work-section" id="work">
          <Reveal>
            <div className="section-heading">
              <div><div className="section-kicker">02 / SELECTED WORK</div><h2>THINGS I&apos;VE <span className="accent-text">BUILT.</span></h2></div>
              <span className="section-count">[ 04 PROJECTS ]</span>
            </div>
          </Reveal>
          <div className="project-list">
            {projects.map((project) => (
              <Reveal key={project.number}>
                <article className="project-card">
                  <div className="project-number">{project.number}</div>
                  <div className="project-main">
                    <div className="project-type">{project.type}</div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
                  </div>
                  <div className="project-side">
                    <span className="project-status"><i /> {project.status}</span>
                    {project.href ? (
                      <a className="project-arrow" href={project.href} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}>
                        <ArrowUpRight size={20} />
                      </a>
                    ) : (
                      <span className="project-arrow"><ArrowUpRight size={20} /></span>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          {/* <p className="small-note">More case studies and live demos can be added as the projects are polished.</p> */}
        </section>

        <section className="section approach-section">
          <Reveal>
            <div className="section-kicker">03 / HOW I LIKE TO WORK</div>
            <div className="approach-grid">
              <div className="approach-card"><Code2 size={21} /><span className="approach-index">01</span><h3>THOUGHTFUL CODE</h3><p>Readable, maintainable solutions before clever shortcuts.</p></div>
              <div className="approach-card"><Layers3 size={21} /><span className="approach-index">02</span><h3>SOLID FOUNDATIONS</h3><p>Good data models, clear APIs and systems that make sense.</p></div>
              <div className="approach-card"><Sparkles size={21} /><span className="approach-index">03</span><h3>DETAILS MATTER</h3><p>Small interaction and usability decisions add up.</p></div>
            </div>
          </Reveal>
        </section>

        <section className="section stack-section" id="stack">
          <Reveal>
            <div className="section-heading">
              <div><div className="section-kicker">04 / TOOLS OF THE TRADE</div><h2>MY <span className="accent-text">STACK.</span></h2></div>
              <Terminal size={25} className="heading-icon" />
            </div>
            <div className="stack-grid">{stack.map((item, index) => <span className="stack-item" key={item}><b>{String(index + 1).padStart(2, "0")}</b>{item}</span>)}</div>
          </Reveal>
        </section>

        <section className="contact-section" id="contact">
          <Reveal>
            <div className="section-kicker">05 / YOUR TURN</div>
            <h2>HAVE A GOOD<br />ONE IN <span className="accent-text">MIND?</span></h2>
            <p>I&apos;m always interested in good problems, thoughtful teams and opportunities to build something useful.</p>
            <a className="pixel-button primary-button contact-button" href="mailto:azghinabdelkarim@gmail.com">SAY HELLO <Mail size={15} /></a>
          </Reveal>
        </section>

        <footer className="footer">
          <a className="brand" href="#home"><span className="brand-mark"><Image src={mascot} alt="" /></span><span className="brand-name">AZGHIN<span>.DEV</span></span></a>
          <span>DESIGNED & BUILT WITH INTENTION.</span>
          <div className="social-links">
            <a href="https://github.com/azghin" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
            <a href="https://linkedin.com/in/azghin-abdelkarim-7b4665248" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          </div>
          <span className="copyright">© {new Date().getFullYear()} AZGHIN ABDELKARIM</span>
        </footer>
      </div>
    </main>
  );
}

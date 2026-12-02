import Image from "next/image";
import type { CSSProperties } from "react";

type TagProps = { items: string[] };

function Tags({ items }: TagProps) {
  return <div className="tg">{items.map((item) => <span key={item}>{item}</span>)}</div>;
}

export function Navigation() {
  return (
    <nav aria-label="Main">
      <a className="br" href="#top0">&lt;SPN/&gt;</a><span className="sp" />
      <div className="lk" id="lk">
        <a href="#about">About</a><a href="#stack">Skills</a><a href="#work">Projects</a>
        <a href="#journey">Experience</a><a href="#quality">Highlights</a><a href="#certifications">Certifications</a><a href="#contact">Contact</a>
      </div>
      <button id="th" aria-label="Toggle theme">{"\u25d0"}</button><button id="mb" aria-label="Menu" aria-expanded="false">{"\u2630"}</button><i id="pgl" />
    </nav>
  );
}

export function Hero() {
  return (
    <div className="w hero-shell">
      <section className="hero">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="cmd"><span>$</span> curl -X GET /engineer <span id="ty"> --header "Accept: dev/full-stack"</span> <i className="cur" /></div>
            <h1 id="nm">Satya Prakash Nath</h1>
            <div className="role">Software Developer · Full-Stack · Backend · <em>Generative AI</em><br />I build scalable web apps, APIs, and AI-powered products.</div>
            <div className="cta"><a className="btn p" href="#work">View my projects</a><a className="btn" href="#contact">Get in touch</a></div>
          </div>
          <aside className="hero-portrait" aria-label="Portrait of Satya Prakash Nath">
            <div className="portrait-frame"><Image src="/satya-prakash-nath.png" alt="Satya Prakash Nath" width={1080} height={1068} priority /></div>
          </aside>
        </div>
        <div className="stats">
          <div><b data-n="3" data-s="+">3+</b><span>featured projects</span></div><div><b data-n="3" data-s="+">3+</b><span>internships</span></div>
          <div><b data-n="10" data-s="+">10+</b><span>responsive pages built</span></div><div><b data-n="8.84" data-s="/10" data-d="2">8.84/10</b><span>CGPA</span></div>
        </div>
      </section>
    </div>
  );
}

export function About() {
  return (
    <section id="about"><div className="w">
      <h2 className="rv">// about</h2><p className="sub rv">Software for real users, thoughtful systems, and useful AI.</p>
      <div className="ab">
        <div className="rv">
          <p>I am a software developer with practical experience across full-stack development, backend systems, quality assurance, and generative AI. I have built REST APIs, AI-driven applications, and responsive web platforms.</p>
          <p>My toolkit includes Java, Spring Boot, Python, FastAPI, React, and microservices. I enjoy solving problems and building scalable, efficient products while continuing to learn new technologies.</p>
        </div>
        <div className="ed on" id="ed"><div className="bar"><i /><i /><i />&nbsp;profile.yaml</div><pre>
          <span className="ln" style={{ "--i": 0 } as CSSProperties & { "--i": number }}><span className="k">name:</span> <span className="s">"Satya Prakash Nath"</span></span>
          <span className="ln" style={{ "--i": 1 } as CSSProperties & { "--i": number }}><span className="k">focus:</span> full-stack, backend</span>
          <span className="ln" style={{ "--i": 2 } as CSSProperties & { "--i": number }}>       generative-ai, quality</span>
          <span className="ln" style={{ "--i": 3 } as CSSProperties & { "--i": number }}><span className="k">builds:</span> web apps, REST APIs</span>
          <span className="ln" style={{ "--i": 4 } as CSSProperties & { "--i": number }}><span className="k">interests:</span> <span className="s">AI + scalable systems</span></span>
          <span className="ln" style={{ "--i": 5 } as CSSProperties & { "--i": number }}><span className="k">status:</span> <span className="s">open to opportunities</span> <span className="c"># ✓</span></span>
        </pre></div>
      </div>
    </div></section>
  );
}

const skillLayers = [
  { title: "Languages", detail: "Languages used across backend, frontend, and data work.", items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { title: "Frontend", detail: "Responsive interfaces and web experiences.", items: ["Next.js", "React", "JavaScript", "TypeScript", "HTML", "CSS", "Bootstrap", "Tailwind CSS"] },
  { title: "Backend & APIs", detail: "Application services, authentication, and integrations.", items: ["Spring Boot", "FastAPI", "Node.js", "REST APIs", "JWT", "Microservices"] },
  { title: "Generative AI", detail: "Language-model applications and retrieval workflows.", items: ["LLMs", "RAG", "NLP", "Prompt Engineering"] },
  { title: "Data", detail: "Relational and document database experience.", items: ["PostgreSQL", "MySQL", "MongoDB", "SQL"] },
  { title: "Cloud & delivery", detail: "Source control, CI/CD, and deployment platforms.", items: ["AWS", "Netlify", "CI/CD", "Git", "GitHub"] },
  { title: "Testing & tools", detail: "Quality checks and everyday development tools.", items: ["Functional testing", "UI testing", "Performance testing", "Postman", "VS Code", "Cursor"] },
];

export function Stack() {
  return <section id="stack"><div className="w"><h2 className="rv">// skills</h2><p className="sub rv">The tools I use to take an idea from interface to production.</p>
    <div id="pipe"><svg aria-hidden="true"><line id="rail" x1="20" y1="0" x2="20" y2="100%" /><line id="fill" x1="20" y1="0" x2="20" y2="0" /><circle id="pkt" cx="20" cy="0" r="6" /></svg>
      {skillLayers.map((layer) => <article className="st" key={layer.title}><h3>{layer.title}<small>{layer.items.length} areas</small></h3><p>{layer.detail}</p><Tags items={layer.items} /></article>)}
    </div>
  </div></section>;
}

const projects = [
  { category: "ai", label: "AI / FULL STACK", title: "AI-Powered Job Scraper", description: "A full-stack job aggregation platform that gathers real-time listings from multiple sources, with secure user authentication.", impact: "Real-time listings · JWT authentication", tools: ["Python", "FastAPI", "TypeScript", "PostgreSQL", "BeautifulSoup", "Requests", "JWT"] },
  { category: "fs", label: "FULL STACK / SAAS", title: "Event SaaS & Digital Ticketing", description: "An event management platform with digital tickets, QR-based attendee verification, event tracking, and analytics dashboards.", impact: "QR ticket verification · event analytics", tools: ["React", "Spring Boot", "MySQL", "Recharts", "Google APIs"] },
  { category: "ai", label: "AI / COMPUTER VISION", title: "AI-Based Image Fusion System", description: "A FusionGAN system combining thermal and visible-spectrum images while preserving important visual information.", impact: "Thermal + visible image fusion", tools: ["Python", "PyTorch", "GANs", "OpenCV", "NumPy"] },
];

export function Work() {
  return <section id="work"><div className="w"><h2 className="rv">// selected projects</h2><p className="sub rv">Full-stack products, useful AI, and practical engineering.</p>
    <div className="fl rv" role="group" aria-label="Filter projects"><button aria-pressed="true" data-f="all">All</button><button aria-pressed="false" data-f="fs">Full Stack</button><button aria-pressed="false" data-f="ai">AI / GenAI</button></div></div>
    <div className="rail" id="rail2" tabIndex={0} aria-label="Projects">
      {projects.map((project, i) => <article className="pc" data-c={project.category} style={{ "--i": i } as CSSProperties & { "--i": number }} key={project.title}>
        <code>{project.label}</code><h3>{project.title}</h3><p>{project.description}</p><div className="m">{project.impact}</div><Tags items={project.tools} /><span className="project-source">GitHub project</span>
      </article>)}</div>
    <div className="w arr"><button id="pv" aria-label="Previous">&larr;</button><button id="nx" aria-label="Next">→</button></div>
  </section>;
}

const experience = [
  { year: "2025", role: "Software / QA Intern", company: "TEKKZY", dates: "Mar 2025 - Aug 2025", details: "Performed functional, UI, and performance testing for web and mobile applications. Documented defects and worked with developers to reproduce and resolve issues." },
  { year: "2024", role: "Full-Stack Developer Intern", company: "AUROSKKIL", dates: "Mar 2024 - Sep 2024", details: "Built MERN stack web applications and designed REST APIs for frontend and backend communication." },
  { year: "2024", role: "Web Development Intern", company: "RINEX", dates: "Jan 2024 - Mar 2024", details: "Built and maintained 10+ responsive web pages, focused on cross-browser support and mobile-first layouts, and collaborated with Git and GitHub." },
];

export function Journey() {
  return <section id="journey"><div className="w"><h2 className="rv">// experience & education</h2><p className="sub rv">Internships, hands-on projects, and my academic foundation.</p>
    <div className="stk">{experience.map((item, i) => <article className="sc" style={{ "--i": i } as CSSProperties & { "--i": number }} key={item.company}>
      <span className="yr">{item.year}</span><b>{item.role} - {item.company}</b><p className="journey-date">{item.dates}</p><p>{item.details}</p>
    </article>)}
      <article className="sc" style={{ "--i": 3 } as CSSProperties & { "--i": number }}><span className="yr">2023-26</span><b>B.Tech, Electrical Engineering</b><p>GCEK Bhawanipatna</p><p>CGPA: 8.84 / 10</p></article>
    </div>
  </div></section>;
}

export function Quality() {
  return <section id="quality"><div className="w"><h2 className="rv">// engineering highlights</h2><p className="sub rv">Experience grounded in practical delivery and quality.</p>
    <div className="dash rv" id="dash">
      <article className="card"><h3>Quality assurance</h3><p>Functional, UI, and performance testing for web and mobile apps, plus structured defect tracking.</p><Tags items={["Functional", "UI", "Performance", "Bug reporting"]} /></article>
      <article className="card"><h3>Backend engineering</h3><p>REST APIs, JWT-based authentication, application services, and microservices architecture.</p><Tags items={["Spring Boot", "FastAPI", "Node.js", "JWT"]} /></article>
      <article className="card"><h3>Generative AI</h3><p>Hands-on work with language models, retrieval-augmented generation, and computer vision.</p><Tags items={["LLMs", "RAG", "NLP", "FusionGAN"]} /></article>
    </div>
  </div></section>;
}

const certifications = [
  "Crash Course on Python",
  "Tata - GenAI Powered Data Analytics Job Simulation - Forage (Jul 2025)",
  "Deloitte Australia - Technology Job Simulation - Forage (Jun 2025)",
];

export function Certifications() {
  return <section id="certifications"><div className="w"><h2 className="rv">// certifications</h2><p className="sub rv">Courses and job simulations completed.</p>
    <div className="cert-list">{certifications.map((item, i) => <article className="cert-card" key={item}><span>0{i + 1}</span><h3>{item}</h3></article>)}</div>
  </div></section>;
}

export function Contact() {
  return <section id="contact"><div className="w"><h2 className="rv">// contact</h2><p className="sub rv">Interested in building thoughtful software together? Let us talk.</p>
    <form id="f" className="api rv" noValidate>
      <div className="rq"><span className="mt">MESSAGE</span><span className="url">nathsatya2002@gmail.com</span><button id="send" type="submit">Send message</button></div>
      <div className="hd"><b>Contact:</b> email <span className="contact-email">nathsatya2002@gmail.com</span> · phone <span className="contact-phone">+91 7894970629</span></div>
      <div className="bd">
        <div className="row"><label htmlFor="n">name</label><input id="n" autoComplete="name" placeholder="Your name" /><div className="er" id="en" /></div>
        <div className="row"><label htmlFor="e">email</label><input id="e" type="email" autoComplete="email" placeholder="you@example.com" /><div className="er" id="ee" /></div>
        <div className="row"><label htmlFor="m">message</label><textarea id="m" rows={3} placeholder="Tell me a little about what you are building." /><div className="er" id="em" /></div>
      </div>
      <div className="rs" id="rs" aria-live="polite"><div className="stt"><span className="badge idle">READY</span><span>Use the contact details above to reach me.</span></div><pre>// I will get back to you soon.</pre></div>
    </form>
    <div className="soc"><a href="mailto:nathsatya2002@gmail.com">nathsatya2002@gmail.com</a><a href="tel:+917894970629">+91 7894970629</a><span>LinkedIn</span><span>GitHub</span></div>
  </div></section>;
}

export function Footer() {
  return <footer>{"\u00a9"} <span id="yr">2026</span> Satya Prakash Nath · Software Developer · Build, test, deliver</footer>;
}

export function FloatingControls() {
  return <><button id="top" aria-label="Back to top">&uarr;</button><div id="toast" role="status" aria-live="polite" /></>;
}
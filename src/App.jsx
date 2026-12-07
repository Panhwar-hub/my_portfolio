import { useEffect, useState } from "react";
import {
  profile, stats, focus, achievements, experience, research,
  skills, education, certs, languages,
} from "./data.js";

const nav = [
  ["achievements", "Achievements"],
  ["experience", "Experience"],
  ["research", "Research"],
  ["skills", "Skills"],
  ["contact", "Contact"],
];

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      els.forEach((e) => e.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      }),
      { rootMargin: "0px 0px -6% 0px" }
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

const I = {
  mail: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>,
  gh: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 19c-4 1.3-4-2-6-2.5m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" /></svg>,
  li: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V17M8 7.5v.01M12 17v-6.5M12 13.5a2.5 2.5 0 0 1 5 0V17" /></svg>,
  doc: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 12h6 M9 16h6" /></svg>,
  arrow: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7 M8 7h9v9" /></svg>,
  pin: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>,
  // focus-area icons
  ai: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4M10 10h4v4h-4z" /></svg>,
  ops: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h18v4H3zM3 13h18v4H3z" /><path d="M7 9h.01M7 15h.01" /></svg>,
  med: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></svg>,
  llm: <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></svg>,
};

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="top">
      <div className="wrap top-in">
        <a href="#top" className="mark" aria-label="Parvez Ali, home">
          <span className="badge">PA</span>
          <span>Parvez Ali</span>
        </a>
        <nav className={open ? "open" : ""} onClick={() => setOpen(false)}>
          {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          <a className="nav-cv" href={profile.cv} target="_blank" rel="noreferrer">Download CV</a>
        </nav>
        <button className="menu" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="status"><span className="dot" />{profile.status}</p>
          <h1>
            AI engineer building <span className="hl">medical imaging</span> systems that run in real clinics.
          </h1>
          <p className="lede">
            I'm Parvez, a software engineer at <strong>deepeye Medical</strong>. I train deep learning models
            on retinal OCT, ship them to production with Ray, ONNX, Docker and GCP, and research how reliable
            they stay over time. I also build with LLMs, RAG and agentic workflows.
          </p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${profile.email}`}>{I.mail}Get in touch</a>
            <a className="btn" href={profile.cv} target="_blank" rel="noreferrer">{I.doc}Download CV</a>
            <a className="btn icon" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">{I.gh}</a>
            <a className="btn icon" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">{I.li}</a>
          </div>
          <p className="loc">{I.pin}{profile.location}</p>
        </div>
        <aside className="focus-card" aria-label="What I do">
          <p className="focus-head">What I do</p>
          {focus.map((f) => (
            <div key={f.key} className={`focus c-${f.key}`}>
              <span className="tile">{I[f.key]}</span>
              <div>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </div>
            </div>
          ))}
        </aside>
      </div>
      <div className="wrap">
        <dl className="stats">
          {stats.map((s) => (
            <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Head({ kicker, title, children }) {
  return (
    <div className="sec-head" data-reveal>
      <p className="kicker">{kicker}</p>
      <h2>{title}</h2>
      {children && <p className="sec-sub">{children}</p>}
    </div>
  );
}

function Achievements() {
  return (
    <section className="sec alt" id="achievements">
      <div className="wrap">
        <Head kicker="Achievements" title="Measurable impact">
          Results from production engineering, applied AI and medical imaging research.
        </Head>
        {achievements.map((g) => (
          <div key={g.key} className={`ach-group c-${g.key}`}>
            <h3 className="ach-title" data-reveal><span className="tile sm">{I[g.key]}</span>{g.group}</h3>
            <div className="ach-grid" style={{ "--n": g.items.length }}>
              {g.items.map((a) => (
                <article key={a.title} className="ach" data-reveal>
                  <p className="metric">{a.metric}</p>
                  <h4>{a.title}</h4>
                  <p>{a.body}</p>
                </article>
              ))}
            </div>
            {g.evidence && (
              <figure className="evidence" data-reveal>
                <img src={g.evidence.src} alt="Google Cloud billing summary showing a 36% month-over-month cost decrease" loading="lazy" />
                <figcaption>{g.evidence.caption}</figcaption>
              </figure>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="sec" id="experience">
      <div className="wrap two-col">
        <div>
          <Head kicker="Experience" title="Where I've worked" />
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.period} data-reveal>
                <div className="t-top">
                  <h3>{e.role}</h3>
                  <span className="t-when">{e.period}</span>
                </div>
                <p className="t-org">{e.org} · {e.place}</p>
                <ul>{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <Head kicker="Education" title="Where I've studied" />
          <div className="edu">
            {education.map((e) => (
              <article key={e.degree} className="card" data-reveal>
                <span className="t-when">{e.period}</span>
                <h3>{e.degree}</h3>
                <p className="t-org">{e.org}</p>
                <p className="pill">{e.note}</p>
              </article>
            ))}
          </div>
          <div className="card side" data-reveal>
            <h3>Certifications</h3>
            <ul className="plain">{certs.map((c) => <li key={c}>{c}</li>)}</ul>
            <h3>Languages</h3>
            <ul className="plain">{languages.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Research() {
  return (
    <section className="sec alt" id="research">
      <div className="wrap">
        <Head kicker="Research & projects" title="Selected work">
          LLM and RAG tools, trustworthy medical AI and applied machine learning.
        </Head>
        <div className="papers">
          {research.map((r) => (
            <article key={r.title} className="card paper" data-reveal>
              <span className="tag">{r.tag}</span>
              <h3>{r.title}</h3>
              <p className="where">{r.where}</p>
              <p>{r.body}</p>
              {r.metrics && <ul className="metrics">{r.metrics.map((m) => <li key={m}>{m}</li>)}</ul>}
              <div className="kw">{r.keywords.map((k) => <span key={k}>{k}</span>)}</div>
              {(r.doi || r.link) && (
                <div className="links">
                  {r.doi && <a className="more" href={r.doi} target="_blank" rel="noreferrer">Read preprint {I.arrow}</a>}
                  {r.link && <a className="more" href={r.link} target="_blank" rel="noreferrer">Code & data {I.arrow}</a>}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="sec" id="skills">
      <div className="wrap">
        <Head kicker="Skills" title="What I work with" />
        <div className="skills">
          {skills.map((s) => (
            <div key={s.group} className="card skill" data-reveal>
              <h3>{s.group}</h3>
              <ul>{s.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="wrap">
        <div className="contact-box" data-reveal>
          <p className="kicker">Contact</p>
          <h2>Let's build reliable AI together.</h2>
          <p className="sec-sub">
            I'm open to PhD positions and happy to talk about AI engineering, MLOps, medical imaging or LLM-based systems.
          </p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${profile.email}`}>{I.mail}{profile.email}</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">{I.li}LinkedIn</a>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer">{I.gh}GitHub</a>
          </div>
        </div>
      </div>
      <footer className="wrap foot">
        <span>© {new Date().getFullYear()} Parvez Ali</span>
        <span>{profile.location}</span>
      </footer>
    </section>
  );
}

export default function App() {
  useReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Achievements />
        <Experience />
        <Research />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
